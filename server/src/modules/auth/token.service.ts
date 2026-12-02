import {config} from "dotenv";
import jwt from "jsonwebtoken";
import {sessionSchema} from "./auth.schema";
import {db} from "../../db";
import {eq} from "drizzle-orm";
import {TokenPayload} from "./auth.type";

config({path: "server/.env.local"})


class TokenService{
    private readonly accessSecret = process.env.JWT_ACCESS_SECRET || "access_secret";
    private readonly refreshSecret = process.env.JWT_REFRESH_SECRET || "refresh_secret";
    private readonly accessExpiresIn = process.env.JWT_ACCESS_EXPIRES_IN || "16m";
    private readonly refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || "30d";

    generateTokens(payload: TokenPayload){
        const accessToken = jwt.sign(payload, this.accessSecret, {
            expiresIn: this.accessExpiresIn as jwt.SignOptions["expiresIn"]
        })

        const refreshToken = jwt.sign(payload, this.refreshSecret, {
            expiresIn: this.refreshExpiresIn as jwt.SignOptions["expiresIn"]
        })

        return {accessToken, refreshToken};
    }

    verifyAccessToken(token: string){
        try{
            return jwt.verify(token, this.accessSecret) as TokenPayload
        } catch (e){
          return null
        }
    }

    verifyRefreshToken(token: string){
        try{
            return jwt.verify(token, this.refreshSecret) as TokenPayload
        } catch (e){
            return null
        }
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

    async findSession(refreshToken: string){
        const [result] = await db
            .select()
            .from(sessionSchema)
            .where(eq(sessionSchema.refreshToken, refreshToken))

        return result ?? null
    }
}

export const tokenServiceExample = new TokenService()