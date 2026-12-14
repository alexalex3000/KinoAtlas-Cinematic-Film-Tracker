"use server"

import {actionClient} from "@/shared/lib/safe-action";
import {serverFetch} from "@/shared/api/server-fetch";
import {ApiResponse} from "@/shared/model/types";
import {AuthUser} from "@/entities/user/model/types";
import {loginValidate} from "@/widgets/login-form/model/types";

export const loginDrop = actionClient
    .schema(loginValidate)
    .action(async ({parsedInput}) => {
        const result = await serverFetch("/auth/login", {
            method: "POST",
            body: JSON.stringify(parsedInput)
        }) as ApiResponse<{ user: AuthUser }>

        console.log(result)

        if(!result.success){
            throw new Error("Check your email or password")
        }

        return result
    })