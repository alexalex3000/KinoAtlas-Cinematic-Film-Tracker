import {LoginType, RegisterType, TokenPayload} from "./auth.type";
import {db} from "../../db";
import {oauthAccountSchema, userSchema, userVerificationCodeSchema} from "../user/user.schema";
import {and, eq} from "drizzle-orm";
import argon2 from "argon2";
import {tokenServiceExample} from "./token.service";
import {OAuthProfile} from "./oauth.provider";
import {HttpError} from "../../middleware/error.middleware";
import crypto from "node:crypto";
import {mailService} from "../../shared/mail/mail.service";
import {SAFE_USER_COLUMNS} from "../user/user.service";
import {User} from "../user/user.type";

class AuthService {
    private readonly pepper = Buffer.from(process.env.PASSWORD_PEPPER || "", "utf-8");

    private hashCode(code: string): string {
        const secret = process.env.OTP_SECRET;
        if (!secret) {
            throw new Error("Missing OTP_SECRET in environment");
        }

        return crypto
            .createHmac("sha256", secret)
            .update(code)
            .digest("hex");
    };

    private isCodeValid (inputCode: string, savedHash: string): boolean {
        const inputBuf = Buffer.from(this.hashCode(inputCode), "hex");
        const savedBuf = Buffer.from(savedHash, "hex");

        if (inputBuf.length !== savedBuf.length) return false;

        return crypto.timingSafeEqual(inputBuf, savedBuf);
    };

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
                    emailVerifiedAt: new Date(),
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

    private queryToRefresh = new Map<string, ReturnType<AuthService["doRefresh"]>>()

    private async doRefresh(oldRefreshToken: string){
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

    async refresh(oldRefreshToken: string) {
        const existing = this.queryToRefresh.get(oldRefreshToken);
        if (existing) {
            return existing;
        }

        const promise = this.doRefresh(oldRefreshToken);
        this.queryToRefresh.set(oldRefreshToken, promise);

        promise
            .then(() => {
                setTimeout(() => this.queryToRefresh.delete(oldRefreshToken), 3000);
            })
            .catch(() => {
                this.queryToRefresh.delete(oldRefreshToken);
            });

        return promise;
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

    async verifyAccount(id: string) {
        const [user] = await db
            .select()
            .from(userSchema)
            .where(eq(userSchema.id, id));

        if (!user) {
            throw new HttpError(401, "User not found");
        }

        if (user.emailVerifiedAt) {
            throw new HttpError(400, "Email is already verified");
        }

        const [currentCode] = await db
            .select()
            .from(userVerificationCodeSchema)
            .where(eq(userVerificationCodeSchema.userId, id));

        const RESEND_COOLDOWN_MS = 60 * 1000;

        if (currentCode) {
            const elapsedMs = Date.now() - currentCode.createdAt.getTime();
            if (elapsedMs < RESEND_COOLDOWN_MS) {
                const retryAfter = Math.ceil((RESEND_COOLDOWN_MS - elapsedMs) / 1000);
                throw new HttpError(
                    429,
                    `Please wait ${retryAfter}s before requesting a new code`
                );
            }
        }

        const code = crypto.randomInt(0, 1_000_000).toString().padStart(6, "0");
        const codeHash = this.hashCode(code);
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        if (!currentCode) {
            await db.insert(userVerificationCodeSchema).values({
                userId: id,
                codeHash,
                expiresAt,
            });
        } else {
            await db
                .update(userVerificationCodeSchema)
                .set({
                    codeHash,
                    expiresAt,
                    attempts: 0,
                    createdAt: new Date(),
                })
                .where(eq(userVerificationCodeSchema.id, currentCode.id));
        }

        await mailService.sendVerificationCode(user.email, code);

        return { success: true };
    }

    async checkCode(id: string, code: string) {
        const [currentCode] = await db
            .select()
            .from(userVerificationCodeSchema)
            .where(eq(userVerificationCodeSchema.userId, id));

        if (!currentCode) {
            throw new HttpError(400, "Check your verification code");
        }

        if (currentCode.expiresAt.getTime() < Date.now()) {
            await db
                .delete(userVerificationCodeSchema)
                .where(eq(userVerificationCodeSchema.id, currentCode.id));
            throw new HttpError(400, "Verification code has expired");
        }

        if (currentCode.attempts >= 5) {
            await db
                .delete(userVerificationCodeSchema)
                .where(eq(userVerificationCodeSchema.id, currentCode.id));
            throw new HttpError(429, "Too many failed attempts. Please request a new code");
        }

        const isValid = this.isCodeValid(code, currentCode.codeHash);

        if (!isValid) {
            await db
                .update(userVerificationCodeSchema)
                .set({ attempts: currentCode.attempts + 1 })
                .where(eq(userVerificationCodeSchema.id, currentCode.id));

            throw new HttpError(400, "Invalid verification code");
        }

        const updatedUser = await db.transaction(async (tx) => {
            const [user] = await tx
                .update(userSchema)
                .set({ emailVerifiedAt: new Date() })
                .where(eq(userSchema.id, id))
                .returning(SAFE_USER_COLUMNS);

            await tx
                .delete(userVerificationCodeSchema)
                .where(eq(userVerificationCodeSchema.id, currentCode.id));

            return user;
        });

        return updatedUser;
    }

    async checkPassword(id: string, password: string){
        const [user] = await db
            .select({
                passwordHash: userSchema.passwordHash
            })
            .from(userSchema)
            .where(eq(userSchema.id, id));

        if (!user || !user.passwordHash) {
            throw new HttpError(401, "Something went wrong");
        }

        const passwordVerified = await argon2.verify(user.passwordHash, password, {
            secret: this.pepper,
        });

        if (!passwordVerified) {
            throw new HttpError(400, "Current password is incorrect");
        }

        return {success: true}
    }

    async changePassword(id: string, password: string){
        const passwordHash = await argon2.hash(password, {
            type: argon2.argon2id,
            secret: this.pepper,
        });

        const [updatedUser] = await db
            .update(userSchema)
            .set({
                passwordHash
            })
            .where(eq(userSchema.id, id))
            .returning(SAFE_USER_COLUMNS)

        return updatedUser ?? null
    }

}

export const authServiceExample = new AuthService();