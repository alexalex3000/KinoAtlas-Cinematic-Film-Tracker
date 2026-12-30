import { ApiResponse } from '@/shared/model/types';
import { makeErrorResponse, parseApiResponse } from './api-response';

const BACKEND_URL = process.env.NEXT_PUBLIC_SERVER_ENDPOINT || 'http://localhost:4000/api/v1';

const NO_REFRESH_PATHS = ['/auth/refresh', '/auth/login', '/auth/register', '/auth/logout'];

let refreshPromise: Promise<boolean> | null = null;

async function refreshTokens(): Promise<boolean> {
    if (!refreshPromise) {
        refreshPromise = fetch(`${BACKEND_URL}/auth/refresh`, {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((res) => res.ok)
            .catch(() => false)
            .finally(() => {
                refreshPromise = null;
            });
    }

    return refreshPromise;
}

export async function clientFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${BACKEND_URL}${cleanEndpoint}`;

    const headers = new Headers(options.headers);
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
        headers.set('Content-Type', 'application/json');
    }

    const doFetch = async (): Promise<Response | null> => {
        try {
            return await fetch(url, {
                ...options,
                credentials: 'include',
                headers,
            });
        } catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') {
                throw error;
            }
            console.error(`[clientFetch] Network error on ${url}:`, error);
            return null;
        }
    };

    let response = await doFetch();
    if (!response) {
        return makeErrorResponse<T>('Server is not available', 500);
    }

    const pathOnly = cleanEndpoint.split('?')[0];
    if (response.status === 401 && !NO_REFRESH_PATHS.includes(pathOnly)) {
        const refreshed = await refreshTokens();
        if (refreshed) {
            const retryResponse = await doFetch();
            if (!retryResponse) {
                return makeErrorResponse<T>('Server is not available', 500);
            }
            response = retryResponse;
        }
    }

    return parseApiResponse<T>(response);
}
