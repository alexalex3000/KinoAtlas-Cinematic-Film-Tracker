"use server"

import {actionClient} from "@/shared/lib/safe-action";
import {serverFetch} from "@/shared/api/server-fetch";
import {getApiErrorMessage} from "@/shared/api/api-response";
import {AuthUser} from "@/entities/user/model/types";
import {loginValidate} from "@/widgets/login-form/model/types";

export const loginDrop = actionClient
    .schema(loginValidate)
    .action(async ({parsedInput}) => {
        const result = await serverFetch<{ user: AuthUser }>("/auth/login", {
            method: "POST",
            body: JSON.stringify(parsedInput)
        });

        if (!result.success) {
            throw new Error(getApiErrorMessage(result.error, "Check your email or password"));
        }

        return result;
    });
