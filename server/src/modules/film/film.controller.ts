import {filmServiceExample} from "./film.service";
import {NextFunction, Response, Request} from "express";
import {FilmsQuery} from "./film.type";
import {AuthorizedRequest} from "../../middleware/auth.middleware";

class FilmController{
    async getFilms(req: AuthorizedRequest, res: Response<unknown, {query: FilmsQuery}>, next: NextFunction){
        try{
            const userId = req.user!.id
            const queryData = res.locals.query

            const result = await filmServiceExample.getFilms(userId, queryData)

            return res.status(200).json({
                success: true,
                data: {
                    films: result
                }
            })
        } catch (e){
            next(e)
        }
    }

    async getDailyFilm(req: Request, res: Response, next: NextFunction){
        try{
            const result = await filmServiceExample.getDailyFilm()

            return res.status(200).json({
                success: true,
                data: {
                    film: result
                }
            })
        } catch (e){
            next(e)
        }
    }
}

export const filmControllerExample = new FilmController()