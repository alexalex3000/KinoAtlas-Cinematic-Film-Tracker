import {filmServiceExample} from "./film.service";
import {NextFunction, Response, Request} from "express";

class FilmController{
    async getFilms(req: Request<{}, {}, {}, {limit: string, page_number: string}>, res: Response, next: NextFunction){
        try{
            const {
                limit,
                page_number
            } = req.query

            const formatedLimit = Number(limit) ?? 30
            const formatedPage = Number(page_number) ?? 0

            const result = await filmServiceExample.getFilms(formatedLimit, formatedPage)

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
}

export const filmControllerExample = new FilmController()