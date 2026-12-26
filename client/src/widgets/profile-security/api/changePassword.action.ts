"use server";

import { actionClient } from "@/shared/lib/safe-action";
import { changePasswordValidate } from "@/widgets/profile-security/model/types";
import { serverFetch } from "@/shared/api/server-fetch";
import { AuthUser } from "@/entities/user/model/types";
import { getApiErrorMessage } from "@/shared/api/api-response";

export const changePasswordDrop = actionClient
    .schema(changePasswordValidate)
    .action(async ({ parsedInput }) => {
        const result = await serverFetch<{ user: AuthUser }>("/auth/password", {
            method: "PATCH",
            body: JSON.stringify({
                currentPassword: parsedInput.initialPassword,
                newPassword: parsedInput.password,
            }),
        });

        if (!result.success) {
            throw new Error(getApiErrorMessage(result.error, "Failed to update password"));
        }

        return result.data;
    });
