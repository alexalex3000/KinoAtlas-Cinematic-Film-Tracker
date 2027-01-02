import { queryFetch } from "@/shared/api/query-fetch";
import { FilmFilterQuery, FilmListItem } from "@/entities/film/model/types";

export const filmApi = {
    async getFilms(query: FilmFilterQuery, signal?: AbortSignal) {
        const limit = query.limit ?? 30;
        const params = new URLSearchParams();

        for (const [key, value] of Object.entries({ ...query, limit })) {
            if (value !== undefined && value !== null) {
                const str = String(value);
                if (str !== "") {
                    params.set(key, str);
                }
            }
        }
        const result = await queryFetch<{ films: FilmListItem[] }>(
            `/films?${params.toString()}`,
            { signal },
        );

        const hasMore = result.films.length > limit;

        return {
            films: hasMore ? result.films.slice(0, limit) : result.films,
            hasMore,
        };
    },
};