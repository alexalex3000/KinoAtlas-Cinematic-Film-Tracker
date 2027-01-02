import {Router} from "express";
import {filmControllerExample} from "./film.controller";
import {validateMiddleware} from "../../middleware/validate.middleware";
import {filmsQueryValidate} from "./film.type";
import {authMiddleware} from "../../middleware/auth.middleware";

export const filmRoute = Router()

filmRoute
    .route("/films")
    .get(authMiddleware,validateMiddleware({query: filmsQueryValidate}),filmControllerExample.getFilms)

filmRoute
    .route("/films/daily")
    .get(filmControllerExample.getDailyFilm)
