import {queryFetch} from "@/shared/api/query-fetch";
import {Film, FilmGenre} from "@/entities/film/model/types";

type FilmFullGenres = FilmGenre | "all"

export const filmApi = {
    async getFilms(page: number, limit = 30, genre: FilmFullGenres = "all", signal?: AbortSignal) {
        const result = await queryFetch<{ films: Film[] }>(
            `/films?page_number=${page}&limit=${limit}`,
            { signal }
        );

        if(result.films.length > limit){
            const films = result.films.slice(0, limit)

            return {
                films,
                hasMore: true
            }
        }

        return {
            films: result.films,
            hasMore: false
        };
    }
};