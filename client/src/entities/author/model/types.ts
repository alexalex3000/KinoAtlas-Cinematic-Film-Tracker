import { Film } from "@/entities/film/model/types";

export interface Author {
    id: string;
    name: string;
    surname: string;
    avatar: string;
    birthDate: Date;
    birthPlace?: string;
    bio?: string;
    professions?: string[];
    films: Film[];
    rating: number;
    starRating: number;
}