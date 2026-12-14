import {serverFetch} from "@/shared/api/server-fetch";
import {ApiResponse} from "@/shared/model/types";
import {AuthUser} from "@/entities/user/model/types";

export const userApi = {
    async getMe() {
        try{
            const result = await serverFetch("/user/me") as ApiResponse<{user: AuthUser}>

            return result
        } catch (e){
            return null
        }
    }
}