"use server";

import { actionClient } from "@/shared/lib/safe-action";
import { changeUserValidate } from "@/widgets/profile-info/model/types";
import { getApiErrorMessage } from "@/shared/api/api-response";
import { serverFetch } from "@/shared/api/server-fetch";
import { AuthUser } from "@/entities/user/model/types";

export const changeMeDrop = actionClient
    .schema(changeUserValidate)
    .action(async ({ parsedInput }) => {
        const result = await serverFetch<{ user: AuthUser }>("/user/me", {
            method: "PATCH",
            body: JSON.stringify(parsedInput),
        });

        if (!result.success) {
            throw new Error(getApiErrorMessage(result.error, "Failed to update profile"));
        }

        return result.data;
    });
