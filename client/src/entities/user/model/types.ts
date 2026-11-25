import {Country, Film} from "@/entities/film/model/types";

export interface User{
    id: string,
    name: string,
    surname: string,
    favorites: Film[],
    watched: Film[],
    email: string,
    watchlist: Film[],
    country: Country
}