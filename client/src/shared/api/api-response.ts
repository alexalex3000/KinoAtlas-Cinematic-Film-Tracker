import { ApiResponse } from '@/shared/model/types';

export function getApiErrorMessage(
    error: Extract<ApiResponse<unknown>, { success: false }>['error'],
    fallback = 'Something went wrong'
): string {
    if (Array.isArray(error)) {
        return error[0]?.message || fallback;
    }

    return error?.message || fallback;
}

export function makeErrorResponse<T>(message: string, status: number): ApiResponse<T> {
    return {
        success: false,
        error: { message },
        status
    };
}

export async function parseApiResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const text = await response.text();
    let result: any = null;

    if (text) {
        try {
            result = JSON.parse(text);
        } catch {
            result = { message: text };
        }
    }

    if (!response.ok) {
        if (result && result.success === false && result.error) {
            return {
                ...result,
                status: response.status
            } as ApiResponse<T>;
        }

        const fallbackMessage =
            (typeof result?.error === 'string' ? result.error : undefined) ||
            result?.message ||
            (response.status === 401
                ? 'Unauthorized'
                : `Request failed with status ${response.status}`);

        return makeErrorResponse<T>(fallbackMessage, response.status);
    }

    if (result && result.success === true) {
        return result as ApiResponse<T>;
    }

    return {
        success: true,
        data: result as T,
    };
}
