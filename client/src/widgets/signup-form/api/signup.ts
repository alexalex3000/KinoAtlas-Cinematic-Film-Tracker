"use server"

import {actionClient} from "@/shared/lib/safe-action";
import {registerValidate} from "@/widgets/signup-form/model/types";
import {serverFetch} from "@/shared/api/server-fetch";
import {getApiErrorMessage} from "@/shared/api/api-response";
import {AuthUser} from "@/entities/user/model/types";

export const signupDrop = actionClient
    .schema(registerValidate)
    .action(async ({parsedInput}) => {
        const result = await serverFetch<{ user: AuthUser }>("/auth/register", {
            method: "POST",
            body: JSON.stringify(parsedInput)
        });

        if (!result.success) {
            throw new Error(getApiErrorMessage(result.error, "Cant register. Pls try later"));
        }

        return result;
    });
