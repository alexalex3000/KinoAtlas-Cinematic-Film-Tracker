import crypto from "crypto";
import {NextFunction, Request, Response} from "express";
import {ChangePasswordType, LoginType, RegisterType} from "./auth.type";
import {authServiceExample} from "./auth.service";
import {AuthorizedRequest} from "../../middleware/auth.middleware";
import {
    getGithubAuthUrl,
    getGithubProfile,
    getGoogleAuthUrl,
    getGoogleProfile,
    OAuthProfile,
} from "./oauth.provider"

const IS_PROD = process.env.NODE_ENV === "production";
const OAUTH_STATE_COOKIE = "oauth_state";

const ACCESS_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: "lax" as const,
    maxAge: 30 * 60 * 1000,
    path: "/",
};

const REFRESH_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: "lax" as const,
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: "/",
};

const OAUTH_STATE_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: "lax" as const,
    maxAge: 10 * 60 * 1000,
    path: "/",
};

class AuthController {
    async login(req: Request<{}, {}, LoginType>, res: Response, next: NextFunction) {
        try {
            const result = await authServiceExample.login(req.body);

            res.cookie("accessToken", result.tokens.accessToken, ACCESS_COOKIE_OPTIONS);
            res.cookie("refreshToken", result.tokens.refreshToken, REFRESH_COOKIE_OPTIONS);

            res.status(200).json({
                success: true,
                data: {
                    user: result.user
                },
            });
        } catch (e) {
            next(e);
        }
    }

    async register(req: Request<{}, {}, RegisterType>, res: Response, next: NextFunction) {
        try {
            const result = await authServiceExample.register(req.body);

            res.cookie("accessToken", result.tokens.accessToken, ACCESS_COOKIE_OPTIONS);
            res.cookie("refreshToken", result.tokens.refreshToken, REFRESH_COOKIE_OPTIONS);

            res.status(200).json({
                success: true,
                data: {
                    user: result.user
                },
            });
        } catch (e) {
            next(e);
        }
    }

    googleAuth = (_req: Request, res: Response) => {
        const state = crypto.randomBytes(16).toString("hex");
        res.cookie(OAUTH_STATE_COOKIE, state, OAUTH_STATE_COOKIE_OPTIONS);
        return res.redirect(getGoogleAuthUrl(state));
    };

    githubAuth = (_req: Request, res: Response) => {
        const state = crypto.randomBytes(16).toString("hex");
        res.cookie(OAUTH_STATE_COOKIE, state, OAUTH_STATE_COOKIE_OPTIONS);
        return res.redirect(getGithubAuthUrl(state));
    };

    private async handleOAuthCallback(
        req: Request,
        res: Response,
        getProfile: (code: string) => Promise<OAuthProfile>
    ) {
        const clientUrl = process.env.CLIENT_URL!;
        const code = req.query.code as string | undefined;
        const state = req.query.state as string | undefined;
        const savedState = req.cookies?.[OAUTH_STATE_COOKIE];

        res.clearCookie(OAUTH_STATE_COOKIE, {path: "/"});

        if (!code || !state || state !== savedState) {
            return res.redirect(`${clientUrl}/login?error=oauth_state`);
        }

        try {
            const profile = await getProfile(code);
            const result = await authServiceExample.loginWithOAuth(profile);

            res.cookie("accessToken", result.tokens.accessToken, ACCESS_COOKIE_OPTIONS);
            res.cookie("refreshToken", result.tokens.refreshToken, REFRESH_COOKIE_OPTIONS);

            return res.redirect(`${clientUrl}/films`);
        } catch (e) {
            console.log(e)

            return res.redirect(`${clientUrl}/login?error=oauth_failed`);
        }
    }

    googleCallback = (req: Request, res: Response) => {
        return this.handleOAuthCallback(req, res, getGoogleProfile);
    };

    githubCallback = (req: Request, res: Response) => {
        return this.handleOAuthCallback(req, res, getGithubProfile);
    };

    async refresh(req: Request, res: Response, next: NextFunction) {
        try {
            const {refreshToken} = req.cookies;


            if (!refreshToken) {
                return res.status(401).json({
                    success: false,
                    error: {
                        message: "Unauthorized"
                    },
                });
            }

            const result = await authServiceExample.refresh(refreshToken);

            res.cookie("accessToken", result.tokens.accessToken, ACCESS_COOKIE_OPTIONS);
            res.cookie("refreshToken", result.tokens.refreshToken, REFRESH_COOKIE_OPTIONS);

            return res.status(200).json({
                success: true,
                data: {
                    user: result.user
                },
            });
        } catch (e) {
            res.clearCookie("accessToken", {path: "/"});
            res.clearCookie("refreshToken", {path: "/"});

            return res.status(401).json({
                success: false,
                error: {
                    message: e instanceof Error ? e.message : "Invalid or expired session"
                },
            });
        }
    }

    async logout(req: Request, res: Response, next: NextFunction) {
        try {
            const {refreshToken} = req.cookies;

            if (refreshToken) {
                await authServiceExample.logout(refreshToken);
            }

            res.clearCookie("accessToken", {path: "/"});
            res.clearCookie("refreshToken", {path: "/"});

            return res.status(200).json({
                success: true,
                data: {
                    message: "Logged out from current device"
                },
            });
        } catch (e) {
            next(e);
        }
    }

    deleteAccount = async (req: AuthorizedRequest, res: Response, next: NextFunction) => {
        try {
            const userId = req.user!.id;

            await authServiceExample.deleteAccount(userId);

            res.clearCookie("accessToken", {path: "/"});
            res.clearCookie("refreshToken", {path: "/"});

            return res.status(200).json({
                success: true,
                data: {
                    message: "Account successful deleted"
                },
            });
        } catch (e) {
            next(e);
        }
    };

    async sendEmailCode(req: AuthorizedRequest, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;

            await authServiceExample.verifyAccount(userId);

            return res.status(200).json({
                success: true,
                data: {
                    message: "Verification code sent",
                },
            });
        } catch (e) {
            next(e);
        }
    }

    async checkEmailCode(req: AuthorizedRequest<{}, {}, {code: string}>, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const { code } = req.body;

            const user = await authServiceExample.checkCode(userId, code);

            return res.status(200).json({
                success: true,
                data: {
                    user,
                },
            });
        } catch (e) {
            next(e);
        }
    }

    async changePassword(req: AuthorizedRequest<{}, {}, ChangePasswordType>, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const { currentPassword, newPassword } = req.body;

            await authServiceExample.checkPassword(userId, currentPassword);
            const result = await authServiceExample.changePassword(userId, newPassword);

            return res.status(200).json({
                success: true,
                data: {
                    user: result
                }
            });
        } catch (e) {
            next(e);
        }
    }
}

export const authControllerExample = new AuthController();