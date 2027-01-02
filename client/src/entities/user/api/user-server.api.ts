import {serverFetch} from "@/shared/api/server-fetch";
import {AuthUser, UserStats} from "@/entities/user/model/types";

export const userServerApi = {
    async getMe() {
        return serverFetch<{user: AuthUser}>("/user/me");
    },

    async getMyStats() {
        return serverFetch<{stats: UserStats}>("/user/me/stats");
    }
};
