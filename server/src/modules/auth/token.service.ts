import {config} from "dotenv";
import jwt from "jsonwebtoken";
import {TokenPayload} from "./auth.schema";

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


}