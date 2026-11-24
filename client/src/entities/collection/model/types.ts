import {Film} from "@/entities/film/model/types";

export interface Collection{
    id: string,
    ownerId: string,
    films: Film[]
}