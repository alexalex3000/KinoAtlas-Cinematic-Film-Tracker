import {Router} from "express";
import {authMiddleware} from "../../middleware/auth.middleware";
import {userControllerExample} from "./user.controller";

export const userRoute = Router()

userRoute
    .route("/me")
    .get(authMiddleware, userControllerExample.getMe)

userRoute
    .route("/me/stats")
    .get(authMiddleware, userControllerExample.getMeStats)