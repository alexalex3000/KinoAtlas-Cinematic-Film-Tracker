import {LoginType, RegisterType, TokenPayload} from "./auth.type";
import {db} from "../../db";
import {oauthAccountSchema, userSchema} from "../user/user.schema";
import {and, eq} from "drizzle-orm";
import argon2 from "argon2";
import {tokenServiceExample} from "./token.service";
import {OAuthProfile} from "./oauth.provider";
import {HttpError} from "../../middleware/error.middleware";

class AuthService {
    private readonly pepper = Buffer.from(process.env.PASSWORD_PEPPER || "", "utf-8");

    async register(data: RegisterType) {
        const [existsUser] = await db
            .select()
            .from(userSchema)
            .where(eq(userSchema.email, data.email));

        if (existsUser) {
            throw new HttpError(409, "User with this email already exists");
        }

        const userPasswordHash = await argon2.hash(data.password, {
            type: argon2.argon2id,
            secret: this.pepper,
        });

        const [newUser] = await db
            .insert(userSchema)
            .values({
                name: data.name,
                surname: data.surname,
                email: data.email,
                passwordHash: userPasswordHash,
                country: data.country,
            })
            .returning();

        const tokenPayload: TokenPayload = {
            role: newUser.role,
            id: newUser.id,
        };

        const tokens = tokenServiceExample.generateTokens(tokenPayload);

        await tokenServiceExample.createSession(newUser.id, tokens.refreshToken);

        const {passwordHash, ...safeUser} = newUser;

        return {
            user: safeUser,
            tokens,
        };
    }

    async login(data: LoginType) {
        const [user] = await db
            .select()
            .from(userSchema)
            .where(eq(userSchema.email, data.email));

        if (!user || !user.passwordHash) {
            throw new HttpError(401, "Check your email or password");
        }

        const passwordVerified = await argon2.verify(user.passwordHash, data.password, {
            secret: this.pepper,
        });

        if (!passwordVerified) {
            throw new HttpError(401, "Check your email or password");
        }

        const payload: TokenPayload = {
            id: user.id,
            role: user.role,
        };

        const tokens = tokenServiceExample.generateTokens(payload);

        await tokenServiceExample.createSession(user.id, tokens.refreshToken);

        const {passwordHash, ...safeUser} = user;

        return {
            user: safeUser,
            tokens,
        };
    }

    async loginWithOAuth(profile: OAuthProfile) {
        const user = await db.transaction(async (tx) => {
            const [existingAccount] = await tx
                .select()
                .from(oauthAccountSchema)
                .where(
                    and(
                        eq(oauthAccountSchema.provider, profile.provider),
                        eq(oauthAccountSchema.providerAccountId, profile.providerAccountId)
                    )
                );

            if (existingAccount) {
                const [linkedUser] = await tx
                    .select()
                    .from(userSchema)
                    .where(eq(userSchema.id, existingAccount.userId));

                if (!linkedUser) {
                    throw new HttpError(404, "Linked user not found");
                }

                return linkedUser;
            }

            const [userByEmail] = await tx
                .select()
                .from(userSchema)
                .where(eq(userSchema.email, profile.email));

            if (userByEmail) {
                // Do not auto-link OAuth to an unverified password-registered account (pre-hijacking protection)
                if (userByEmail.passwordHash) {
                    throw new HttpError(409, "Account with this email already exists. Please sign in with your password.");
                }

                await tx.insert(oauthAccountSchema).values({
                    provider: profile.provider,
                    providerAccountId: profile.providerAccountId,
                    userId: userByEmail.id,
                });

                return userByEmail;
            }

            const [newUser] = await tx
                .insert(userSchema)
                .values({
                    name: profile.name,
                    surname: profile.surname,
                    email: profile.email,
                    passwordHash: null,
                    logoUrl: profile.logoUrl,
                    country: null,
                })
                .returning();

            await tx.insert(oauthAccountSchema).values({
                provider: profile.provider,
                providerAccountId: profile.providerAccountId,
                userId: newUser.id,
            });

            return newUser;
        });

        const payload: TokenPayload = {
            id: user.id,
            role: user.role,
        };

        const tokens = tokenServiceExample.generateTokens(payload);

        await tokenServiceExample.createSession(user.id, tokens.refreshToken);

        const {passwordHash, ...safeUser} = user;

        return {
            user: safeUser,
            tokens,
        };
    }

    async refresh(oldRefreshToken: string) {
        if (!oldRefreshToken) {
            throw new Error("Something went wrong");
        }

        const verifyToken = tokenServiceExample.verifyRefreshToken(oldRefreshToken);
        const isSessionExist = await tokenServiceExample.findSession(oldRefreshToken);

        if (!verifyToken || !isSessionExist) {
            throw new Error("Invalid or expired session");
        }

        const [user] = await db
            .select()
            .from(userSchema)
            .where(eq(userSchema.id, verifyToken.id));

        if (!user) {
            throw new Error("User not found");
        }

        const payload: TokenPayload = {
            id: user.id,
            role: user.role,
        };

        const tokens = tokenServiceExample.generateTokens(payload);

        await tokenServiceExample.refreshSession(tokens.refreshToken, oldRefreshToken);

        const {passwordHash, ...safeUser} = user;

        return {
            user: safeUser,
            tokens,
        };
    }

    async logout(refreshToken: string) {
        await tokenServiceExample.deleteSession(refreshToken);
    }

    async deleteAccount(userId: string) {
        await tokenServiceExample.deleteAllSession(userId);

        await db
            .delete(userSchema)
            .where(eq(userSchema.id, userId));
    }
}

export const authServiceExample = new AuthService();