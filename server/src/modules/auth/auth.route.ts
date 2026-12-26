import {Router} from "express";
import {validateMiddleware} from "../../middleware/validate.middleware";
import {changePasswordValidate, codeValidate, loginValidate, registerValidate} from "./auth.type";
import {authControllerExample} from "./auth.controller";
import {authMiddleware} from "../../middleware/auth.middleware";

export const authRoute = Router();

authRoute
    .route("/login")
    .post(
        validateMiddleware({body: loginValidate}),
        authControllerExample.login
    );

authRoute
    .route("/register")
    .post(
        validateMiddleware({body: registerValidate}),
        authControllerExample.register
    );

authRoute
    .route("/password")
    .patch(
        authMiddleware,
        validateMiddleware({body: changePasswordValidate}),
        authControllerExample.changePassword
    )

authRoute
    .route("/refresh")
    .post(
        authControllerExample.refresh
    );

authRoute
    .route("/delete")
    .delete(
        authMiddleware,
        authControllerExample.deleteAccount
    );

authRoute
    .route("/logout")
    .delete(
        authMiddleware,
        authControllerExample.logout
    );

authRoute
    .route("/email/get-code")
    .post(
        authMiddleware,
        authControllerExample.sendEmailCode
    )

authRoute
    .route("/email/check")
    .post(
        authMiddleware,
        validateMiddleware({body: codeValidate }),
        authControllerExample.checkEmailCode
    )


authRoute.get("/google", authControllerExample.googleAuth);
authRoute.get("/google/callback", authControllerExample.googleCallback);
authRoute.get("/github", authControllerExample.githubAuth);
authRoute.get("/github/callback", authControllerExample.githubCallback);