import {Film} from "@/entities/film/model/types";

export interface Actor {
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