import {Router} from "express";
import {authMiddleware} from "../../middleware/auth.middleware";
import {userControllerExample} from "./user.controller";
import {validateMiddleware} from "../../middleware/validate.middleware";
import {avatarFileValidate, filmIdValidate, ratingValidate, userValidate} from "./user.type";
import {uploadAvatarMiddleware} from "../../middleware/upload.middleware";

export const userRoute = Router()

userRoute
    .route("/me")
    .get(authMiddleware, userControllerExample.getMe)
    .patch(authMiddleware, validateMiddleware({body: userValidate}), userControllerExample.changeMe)

userRoute
    .route("/me/stats")
    .get(authMiddleware, userControllerExample.getMeStats)

userRoute
    .route("/me/avatar")
    .patch(authMiddleware, uploadAvatarMiddleware, validateMiddleware({ file: avatarFileValidate }), userControllerExample.updateMyAvatar)
    .delete(authMiddleware, userControllerExample.deleteMyAvatar)

userRoute
    .route("/me/films/watched")
    .post(authMiddleware, validateMiddleware({body: filmIdValidate}), userControllerExample.filmToggleWatched)

userRoute
    .route("/me/films/favorite")
    .post(authMiddleware, validateMiddleware({body: filmIdValidate}), userControllerExample.filmToggleFavorite)

userRoute
    .route("/me/films/wanted")
    .post(authMiddleware, validateMiddleware({body: filmIdValidate}), userControllerExample.filmToggleWanted)

userRoute
    .route("/me/films/:filmId/stats")
    .get(authMiddleware, validateMiddleware({ params: filmIdValidate }), userControllerExample.getUserFilmStatus)

userRoute
    .route("/me/films/:filmId/rating")
    .get(authMiddleware, validateMiddleware({ params: filmIdValidate }), userControllerExample.getUserFilmRating)
    .post(authMiddleware, validateMiddleware({ params: filmIdValidate , body: ratingValidate}), userControllerExample.rateFilm)