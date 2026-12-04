import {NextFunction, Request, Response} from "express";
import {LoginType, RegisterType} from "./auth.type";
import {authServiceExample} from "./auth.service";
import {AuthorizedRequest} from "../../middleware/auth.middleware";

const IS_PROD = process.env.NODE_ENV === "production";

const ACCESS_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: "lax" as const,
    maxAge: 15 * 60 * 1000,
    path: "/",
};

const REFRESH_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: "lax" as const,
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: "/",
};

class AuthController{
    async login(req: Request<{}, {}, LoginType>, res: Response, next: NextFunction){
        try{
            const result = await authServiceExample.login(req.body);

            res.cookie("accessToken", result.tokens.accessToken, ACCESS_COOKIE_OPTIONS)
            res.cookie("refreshToken", result.tokens.refreshToken, REFRESH_COOKIE_OPTIONS)

            res.status(200).json({
                success: true,
                user: result.user
            })
        } catch (e){
            next(e)
        }
    }

    async register(req: Request<{}, {}, RegisterType>, res: Response, next: NextFunction){
        try{
            const result = await authServiceExample.register(req.body);

            res.cookie("accessToken", result.tokens.accessToken, ACCESS_COOKIE_OPTIONS)
            res.cookie("refreshToken", result.tokens.refreshToken, REFRESH_COOKIE_OPTIONS)

            res.status(200).json({
                success: true,
                user: result.user
            })
        } catch (e){
            next(e)
        }
    }

    async refresh(req: Request, res: Response, next: NextFunction) {
        try {
            const { refreshToken } = req.cookies;

            if (!refreshToken) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized"
                });
            }

            const result = await authServiceExample.refresh(refreshToken);

            res.cookie("accessToken", result.tokens.accessToken, ACCESS_COOKIE_OPTIONS);
            res.cookie("refreshToken", result.tokens.refreshToken, REFRESH_COOKIE_OPTIONS);

            return res.status(200).json({
                success: true,
                user: result.user,
            });
        } catch (e) {
            res.clearCookie("accessToken", { path: "/" });
            res.clearCookie("refreshToken", { path: "/" });

            return res.status(401).json({
                success: false,
                message: e instanceof Error ? e.message : "Invalid or expired session"
            });
        }
    }

    async logout(req: Request, res: Response, next: NextFunction) {
        try {
            const { refreshToken } = req.cookies;

            if (refreshToken) {
                await authServiceExample.logout(refreshToken);
            }

            res.clearCookie("accessToken", { path: "/" });
            res.clearCookie("refreshToken", { path: "/" });

            return res.status(200).json({
                success: true,
                message: "Logged out from current device",
            });
        } catch (e) {
            next(e);
        }
    }

    deleteAccount = async (req: AuthorizedRequest, res: Response, next: NextFunction) => {
        try {
            const userId = req.user!.id;

            await authServiceExample.deleteAccount(userId);

            res.clearCookie("accessToken", { path: "/" });
            res.clearCookie("refreshToken", { path: "/" });

            return res.status(200).json({
                success: true,
                message: "Account successful deleted",
            });
        } catch (e) {
            next(e);
        }
    }}

export const authControllerExample = new AuthController()
