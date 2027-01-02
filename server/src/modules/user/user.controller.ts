import {AuthorizedRequest} from "../../middleware/auth.middleware";
import {NextFunction, Response} from "express";
import {userServiceExample} from "./user.service";
import {HttpError} from "../../middleware/error.middleware";
import {FilmId, RateType, User} from "./user.type";
import {s3Service} from "../../shared/s3/s3.service";

class UserController{
    async getMe(req: AuthorizedRequest, res: Response, next: NextFunction){
        try{
            const id = req.user!.id

            const user = await userServiceExample.getUserById(id)

            if(!user){
                throw new HttpError(401, "User not found")
            }

            res.status(200).json({
                success: true,
                data: {
                    user
                }
            })
        } catch (e){
            next(e)
        }
    }

    async getMeStats(req: AuthorizedRequest, res: Response, next: NextFunction){
        try{
            const id = req.user!.id

            const stats = await userServiceExample.getUserStats(id)

            if(!stats){
                throw new HttpError(401, "User not found")
            }

            res.status(200).json({
                success: true,
                data: {
                    stats
                }
            })
        } catch (e){
            next(e)
        }
    }

    async updateMyAvatar(req: AuthorizedRequest, res: Response, next: NextFunction) {
        try {
            const id = req.user!.id;

            if (!req.file) {
                throw new HttpError(400, "Avatar file is required");
            }

            const currentUser = await userServiceExample.getUserById(id);
            if (!currentUser) {
                throw new HttpError(401, "User not found");
            }

            const newLogoUrl = await s3Service.uploadFile(req.file, `avatars/${id}`);
            const user = await userServiceExample.changeAvatar(id, newLogoUrl);

            if (currentUser.logoUrl) {
                await s3Service.deleteByUrl(currentUser.logoUrl).catch((err) => {
                    console.error("[S3] Failed to delete old avatar:", err);
                });
            }

            res.status(200).json({
                success: true,
                data: {
                    user,
                },
            });
        } catch (e) {
            next(e);
        }
    }

    async deleteMyAvatar(req: AuthorizedRequest, res: Response, next: NextFunction) {
        try {
            const id = req.user!.id;

            const currentUser = await userServiceExample.getUserById(id);

            if (!currentUser) {
                throw new HttpError(401, "User not found");
            }

            const user = await userServiceExample.changeAvatar(id, null);

            if (currentUser.logoUrl) {
                await s3Service.deleteByUrl(currentUser.logoUrl).catch((err) => {
                    console.log(`S3 error: ${err}`)
                });
            }

            res.status(200).json({
                success: true,
                data: {
                    user,
                },
            });
        } catch (e) {
            next(e);
        }
    }

    async changeMe(req: AuthorizedRequest<{}, {}, Partial<User>>, res: Response, next: NextFunction){
        try{
            const id = req.user!.id

            if (!id) {
                throw new HttpError(401, "User not found");
            }

            const user = await userServiceExample.changeUser(id, req.body)

            res.status(200).json({
                success: true,
                data: {
                    user
                }
            })
        } catch (e){
            next(e)
        }
    }

    async filmToggleWatched(req: AuthorizedRequest<{}, {}, FilmId>, res: Response, next: NextFunction){
        try{
            const userId = req.user!.id

            const filmId = req.body.filmId

            const result = await userServiceExample.changeFilmStatus(userId, filmId, "watched")

            return res.status(200).json({
                success: true,
                data: result
            })
        } catch (e){
            next(e)
        }
    }

    async filmToggleFavorite(req: AuthorizedRequest<{}, {}, FilmId>, res: Response, next: NextFunction){
        try{
            const userId = req.user!.id

            const filmId = req.body.filmId

            const result = await userServiceExample.changeFilmStatus(userId, filmId, "favorite")

            return res.status(200).json({
                success: true,
                data: result
            })
        } catch (e){
            next(e)
        }
    }

    async filmToggleWanted(req: AuthorizedRequest<{}, {}, FilmId>, res: Response, next: NextFunction){
        try{
            const userId = req.user!.id

            const filmId = req.body.filmId

            const result = await userServiceExample.changeFilmStatus(userId, filmId, "wanted")

            return res.status(200).json({
                success: true,
                data: result
            })
        } catch (e){
            next(e)
        }
    }

    async getUserFilmStatus(req: AuthorizedRequest, res: Response<unknown, { params: FilmId }>, next: NextFunction,
    ) {
        try {
            const userId = req.user!.id;
            const { filmId } = res.locals.params;

            const result = await userServiceExample.getUserFilmStatus(userId, filmId);

            return res.status(200).json({
                success: true,
                data: {
                    filmStats: result
                },
            });
        } catch (e) {
            next(e);
        }
    }

    async getUserFilmRating(req: AuthorizedRequest, res: Response<unknown, { params: FilmId }>, next: NextFunction){
        try {
            const userId = req.user!.id;
            const { filmId } = res.locals.params;

            const rating = await userServiceExample.getUserFilmRating(userId, filmId)

            return res.status(200).json({
                success: true,
                data: {
                    rating
                }
            })
        } catch (e){
            next(e)
        }
    }

    async rateFilm(req: AuthorizedRequest<unknown, unknown, RateType>, res: Response<unknown, { params: FilmId }>, next: NextFunction){
        try {
            const userId = req.user!.id;
            const { filmId } = res.locals.params;
            const filmRating = req.body.rating

            const rating = await userServiceExample.rateFilm(userId, filmId, filmRating)

            return res.status(200).json({
                success: true,
                data: {
                    rating
                }
            })
        } catch (e){
            next(e)
        }
    }


}

export const userControllerExample = new UserController()