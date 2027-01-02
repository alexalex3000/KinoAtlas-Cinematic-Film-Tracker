import { queryFetch } from "@/shared/api/query-fetch";
import { FilmRole } from "@/entities/user/model/types";

export interface FilmCondition<R extends FilmRole = FilmRole> {
    active: boolean;
    role: R;
}

export const userClientApi = {
    toggleFilmStatus: ({ filmId, role }: { filmId: string; role: FilmRole }) => {
        return queryFetch<FilmCondition>(`/user/me/films/${role}`, {
            method: "POST",
            body: JSON.stringify({ filmId }),
        });
    },
};