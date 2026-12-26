import {clientFetch} from "@/shared/api/client-fetch";
import {AuthUser} from "@/entities/user/model/types";

export const verifyApi = {
    async sendCode(){
        return clientFetch<{message: string}>("/auth/email/get-code", {
            method: "POST"
        })
    },

    async checkCode(code: string){
        return clientFetch<{user: AuthUser}>("/auth/email/check", {
            method: "POST",
            body: JSON.stringify({code})
        })
    }
}