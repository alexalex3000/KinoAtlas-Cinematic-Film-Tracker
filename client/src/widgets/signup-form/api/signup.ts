"use server"

import {actionClient} from "@/shared/lib/safe-action";
import {registerValidate} from "@/widgets/signup-form/model/types";
import {serverFetch} from "@/shared/api/server-fetch";
import {ApiResponse} from "@/shared/model/types";
import {AuthUser} from "@/entities/user/model/types";

export const signupDrop = actionClient
    .schema(registerValidate)
    .action(async ({parsedInput}) => {
        const result = await serverFetch("/auth/register", {
            method: "POST",
            body: JSON.stringify(parsedInput)
        }) as ApiResponse<{ user: AuthUser }>

        if(!result.success){
            throw new Error("Cant register. Pls try later")
        }

        return result
    })