import "server-only";
import { serverFetch } from "@/shared/api/server-fetch";
import { Film } from "@/entities/film/model/types";

export const filmServerApi = {
    getDailyFilm() {
        return serverFetch<{ film: Film | null }>("/films/daily");
    },
};
