import {config} from "dotenv";
import jwt from "jsonwebtoken";
import {sessionSchema, TokenPayload} from "./auth.schema";
import {db} from "../../db";
import {eq} from "drizzle-orm";

config({path: "server/.env.local"})


class TokenService{
    private readonly accessSecret = process.env.JWT_ACCESS_SECRET || "access_secret";
    private readonly refreshSecret = process.env.JWT_REFRESH_SECRET || "refresh_secret";
    private readonly accessExpiresIn = process.env.JWT_ACCESS_EXPIRES_IN || "16m";
    private readonly refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || "30d";

    generateToken(payload: TokenPayload){
        const accessToken = jwt.sign(payload, this.accessSecret, {
            expiresIn: this.accessExpiresIn as jwt.SignOptions["expiresIn"]
        })

        const refreshToken = jwt.sign(payload, this.refreshSecret, {
            expiresIn: this.refreshExpiresIn as jwt.SignOptions["expiresIn"]
        })

        return {accessToken, refreshToken};
    }

    verifyAccessToken(token: string){
        jwt.verify(token, this.accessSecret)
    }

    verifyRefreshToken(token: string){
        jwt.verify(token, this.refreshSecret)
    }

    async createSession(userId: string, refreshToken: string){
        const expiresAt = new Date()
        const duration = Number.parseInt(this.refreshExpiresIn, 5)
        expiresAt.setDate(expiresAt.getDate() + duration)

        const [result] = await db
            .insert(sessionSchema)
            .values({
                userId,
                refreshToken,
                expiresAt
            })
            .returning()

        return result
    }

    async refreshSession(newRefreshToken: string, oldRefreshToken: string){
        const expiresAt = new Date()
        const duration = Number.parseInt(this.refreshExpiresIn, 5)
        expiresAt.setDate(expiresAt.getDate() + duration)

        const [result] = await db
            .update(sessionSchema)
            .set({
                refreshToken: newRefreshToken,
                expiresAt
            })
            .where(eq(sessionSchema.refreshToken, oldRefreshToken))
            .returning()

        return result
    }

    async deleteSession(refreshToken: string){
        await db
            .delete(sessionSchema)
            .where(eq(sessionSchema.refreshToken, refreshToken))
    }

    async deleteAllSession(userId:string){
        await db
            .delete(sessionSchema)
            .where(eq(sessionSchema.userId, userId))
    }
}