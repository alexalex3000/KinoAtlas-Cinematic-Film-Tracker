import {filmServiceExample} from "./film.service";
import {NextFunction, Response, Request} from "express";

class FilmController{
    async getFilms(req: Request<{}, {}, {}, {limit: string, page_number: string}>, res: Response, next: NextFunction){
        try{
            const {
                limit,
                page_number
            } = req.query

            const parsedLimit = limit ? Number(limit) : 30
            const parsedPage = page_number ? Number(page_number) : 0

            const formattedLimit = Number.isInteger(parsedLimit) && parsedLimit > 0
                ? Math.min(parsedLimit, 100)
                : 30
            const formattedPage = Number.isInteger(parsedPage) && parsedPage >= 0
                ? parsedPage
                : 0

            const result = await filmServiceExample.getFilms(formattedLimit, formattedPage)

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