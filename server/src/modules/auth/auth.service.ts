import {LoginType, RegisterType, TokenPayload} from "./auth.type";
import {db} from "../../db";
import {userSchema} from "../user/user.schema";
import {eq} from "drizzle-orm";
import argon2 from "argon2";
import {config} from "dotenv";
import {tokenServiceExample} from "./token.service";

config({path: "server/.env.local"})

class AuthService{
    private readonly pepper =  Buffer.from(process.env.PASSWORD_PEPPER || "", "utf-8");

    async register(data: RegisterType){
        const [existsUser] = await db
            .select()
            .from(userSchema)
            .where(eq(userSchema.email, data.email))

        if(existsUser){
            throw new Error("User with this email already exists")
        }

        const userPasswordHash = await argon2.hash(data.password, {
            type: argon2.argon2id,
            secret: this.pepper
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
            .returning()

        const tokenPayload: TokenPayload = {
            role: newUser.role,
            id: newUser.id
        }

        const tokens = tokenServiceExample.generateTokens(tokenPayload)

        await tokenServiceExample.createSession(newUser.id, tokens.refreshToken)

        const {passwordHash, ...safeUser} = newUser

        return {
            user: safeUser,
            tokens
        }
    }

    async login(data: LoginType){
        const [user] = await db
            .select()
            .from(userSchema)
            .where(eq(userSchema.email, data.email))

        if(!user){
            throw new Error("Check your email or password");
        }

        if (!user || !user.passwordHash) {
            throw new Error("Check your email or password");
        }

        const passwordVerified = await argon2.verify(user.passwordHash, data.password, {
            secret: this.pepper
        })

        if(!passwordVerified){
            throw new Error("Check your email or password");
        }

        const payload: TokenPayload = {
            id: user.id,
            role: user.role,
        }

        const tokens = tokenServiceExample.generateTokens(payload)

        await tokenServiceExample.createSession(user.id, tokens.refreshToken)

        const {passwordHash, ...safeUser} = user

        return {
            user: safeUser,
            tokens: tokens,
        }
    }

    async refresh(oldRefreshToken: string){
        if(!oldRefreshToken){
            throw new Error("Something wend wrong");
        }

        const verifyToken = tokenServiceExample.verifyRefreshToken(oldRefreshToken)
        const isSessionExist = await tokenServiceExample.findSession(oldRefreshToken)

        if(!verifyToken || !isSessionExist){
            throw new Error("Invalid or expired session");
        }

        const [user] = await db
            .select()
            .from(userSchema)
            .where(eq(userSchema.id, verifyToken.id))

        if(!user){
            throw new Error("User not found");
        }

        const payload = {
            id: user.id,
            role: user.role,
        }

        const tokens = tokenServiceExample.generateTokens(payload)

        await tokenServiceExample.refreshSession(tokens.refreshToken, oldRefreshToken)

        const {passwordHash, ...safeUser} = user

        return {
            user: safeUser,
            tokens: tokens,
        }
    }

    async logout(refreshToken: string){
        await tokenServiceExample.deleteSession(refreshToken)
    }

    async deleteAccount(userId: string){
        await tokenServiceExample.deleteAllSession(userId)

        await db
            .delete(userSchema)
            .where(eq(userSchema.id, userId))
    }
}

export const authServiceExample = new AuthService()