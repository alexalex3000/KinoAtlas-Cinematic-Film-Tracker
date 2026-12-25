import {clientFetch} from "@/shared/api/client-fetch";

export const verifyApi = {
    async sendCode(){
        return clientFetch<{message: string}>("/auth/email/get-code", {
            method: "POST"
        })
    },

    async checkCode(code: string){
        return clientFetch<{message: string}>("/auth/email/check", {
            method: "POST",
            body: JSON.stringify({code})
        })
    }
}