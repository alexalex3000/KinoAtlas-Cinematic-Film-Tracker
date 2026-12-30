import { clientFetch } from "./client-fetch";
import { getApiErrorMessage } from "./api-response";
import { ApiError } from "@/shared/model/types";

export async function queryFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const result = await clientFetch<T>(endpoint, options);

    if (!result.success) {
        const message = getApiErrorMessage(result.error);
        const fieldErrors = Array.isArray(result.error) ? result.error : undefined;
        throw new ApiError(result.status ?? 500, message, fieldErrors);
    }

    return result.data;
}