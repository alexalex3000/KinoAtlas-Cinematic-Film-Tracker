import {Router} from "express";
import {filmControllerExample} from "./film.controller";
import {validateMiddleware} from "../../middleware/validate.middleware";
import {filmsQueryValidate} from "./film.type";

export const filmRoute = Router()

filmRoute
    .route("/films")
    .get(validateMiddleware({query: filmsQueryValidate}),filmControllerExample.getFilms)