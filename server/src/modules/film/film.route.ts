import {Router} from "express";
import {filmControllerExample} from "./film.controller";

export const filmRoute = Router()

filmRoute
    .route("/films")
    .get(filmControllerExample.getFilms)
