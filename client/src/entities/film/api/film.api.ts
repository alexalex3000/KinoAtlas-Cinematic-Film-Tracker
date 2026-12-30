import {queryFetch} from "@/shared/api/query-fetch";
import {Film} from "@/entities/film/model/types";

export const filmApi = {
    async getFilms(page: number, limit = 30, signal?: AbortSignal) {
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