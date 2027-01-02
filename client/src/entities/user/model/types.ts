import {Country, Film} from "@/entities/film/model/types";
import {Actor} from "@/entities/actor/model/types";
import {Author} from "@/entities/author/model/types";

export interface User{
    id: string,
    name: string,
    surname: string,
    favoriteFilms: Film[],
    favoriteActors: Actor[],
    favoriteAuthors: Author[],
    watched: Film[],
    email: string,
    watchlist: Film[],
    country: Country
}

export interface AuthUser {
    id: string;
    name: string;
    surname: string | null;
    email: string;
    logoUrl: string | null;
    country: Country | null;
    role: "user" | "admin";
    emailVerifiedAt: string | null;
}

export interface UserStats {
    watched: number,
    favorite: number,
    wanted: number,
    collections: number,
}

export type UserStatsUnion = keyof UserStats

export interface UserFilmStatus{
    watched: boolean,
    favorite: boolean,
    wanted: boolean,
}

export type FilmRole = "favorite" | "watched" | "wanted"