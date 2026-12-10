const BACKEND_URL = process.env.NEXT_PUBLIC_SERVER_ENDPOINT || 'http://localhost:4200/api/v1';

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
): Promise<T> {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${BACKEND_URL}${cleanEndpoint}`;

    const headers = new Headers(options.headers);
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
        headers.set('Content-Type', 'application/json');
    }

    const doFetch = async () => {
        try {
            return await fetch(url, {
                ...options,
                credentials: 'include',
                headers,
            });
        } catch (error) {
            console.error(`[clientFetch] Network error on ${url}:`, error);
            throw new Error('Server is not available');
        }
    };

    let response = await doFetch();

    const pathOnly = cleanEndpoint.split('?')[0];
    if (response.status === 401 && !NO_REFRESH_PATHS.includes(pathOnly)) {
        const refreshed = await refreshTokens();
        if (refreshed) {
            response = await doFetch();
        }
    }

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
        throw new Error(result?.message || `Request failed with status ${response.status}`);
    }

    return result as T;
}
