import "server-only";
import { serverFetch } from "@/shared/api/server-fetch";
import { DailyFilm } from "@/entities/film/model/types";

export const filmServerApi = {
    getDailyFilm() {
        return serverFetch<{ film: DailyFilm | null }>("/films/daily");
    },
};
