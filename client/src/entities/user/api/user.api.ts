import {serverFetch} from "@/shared/api/server-fetch";
import {ApiResponse} from "@/shared/model/types";
import {AuthUser, UserStats} from "@/entities/user/model/types";

export const userApi = {
    async getMe() {
        try{
            const result = await serverFetch("/user/me") as ApiResponse<{user: AuthUser}>

            return result
        } catch (e){
            return null
        }
    },

    async getMyStats(){
        try{
            const result = await serverFetch("/user/me/stats") as ApiResponse<{stats: UserStats}>

            return result
        } catch (e){
            return null
        }
    }
}