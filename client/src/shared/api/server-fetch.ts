import 'server-only';
import { cookies } from 'next/headers';
import { ApiResponse } from '@/shared/model/types';
import { makeErrorResponse, parseApiResponse } from './api-response';

const BACKEND_URL = process.env.SERVER_ENDPOINT || 'http://localhost:4000/api/v1';

export async function serverFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    const cookieStore = await cookies();
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${BACKEND_URL}${cleanEndpoint}`;

    const cookieHeader = cookieStore
        .getAll()
        .map((c) => `${c.name}=${c.value}`)
        .join('; ');

    const headers = new Headers(options.headers);

    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
        headers.set('Content-Type', 'application/json');
    }

    if (cookieHeader) {
        headers.set('Cookie', cookieHeader);
    }

    let response: Response;

    try {
        response = await fetch(url, {
            ...options,
            headers,
            cache: options.cache || 'no-store',
        });
    } catch (error) {
        console.error(`[serverFetch] Network error on ${url}:`, error);
        return makeErrorResponse<T>('Server is not available', 500);
    }

    const setCookieHeaders = response.headers.getSetCookie?.() ?? [];

    for (const cookieStr of setCookieHeaders) {
        if (!cookieStr) continue;

        const [nameValue, ...directives] = cookieStr.split(';');
        const eqIndex = nameValue.indexOf('=');
        if (eqIndex <= 0) continue;

        const name = nameValue.slice(0, eqIndex).trim();
        const value = nameValue.slice(eqIndex + 1).trim();
        if (!name) continue;

        const lowerDirectives = directives.map((d) => d.trim().toLowerCase());
        const isHttpOnly = lowerDirectives.includes('httponly');
        const isSecure = lowerDirectives.includes('secure');

        const pathDir = directives.find((d) => d.trim().toLowerCase().startsWith('path='));
        const path = pathDir ? pathDir.split('=')[1].trim() : '/';

        const maxAgeDir = directives.find((d) => d.trim().toLowerCase().startsWith('max-age='));
        const maxAge = maxAgeDir ? parseInt(maxAgeDir.split('=')[1].trim(), 10) : undefined;

        const expiresDir = directives.find((d) => d.trim().toLowerCase().startsWith('expires='));
        const expiresAt = expiresDir ? Date.parse(expiresDir.slice(expiresDir.indexOf('=') + 1).trim()) : undefined;

        const sameSiteDir = directives.find((d) => d.trim().toLowerCase().startsWith('samesite='));
        const sameSiteRaw = sameSiteDir ? sameSiteDir.split('=')[1].trim().toLowerCase() : 'lax';
        const sameSite =
            sameSiteRaw === 'strict' || sameSiteRaw === 'none' || sameSiteRaw === 'lax'
                ? sameSiteRaw
                : 'lax';

        const isDeleted =
            value === '' ||
            (maxAge !== undefined && !Number.isNaN(maxAge) && maxAge <= 0) ||
            (expiresAt !== undefined && !Number.isNaN(expiresAt) && expiresAt <= Date.now());

        try {
            if (isDeleted) {
                cookieStore.delete(name);
            } else {
                cookieStore.set(name, value, {
                    httpOnly: isHttpOnly,
                    secure: process.env.NODE_ENV === 'production' ? isSecure : false,
                    sameSite,
                    path,
                    ...(maxAge !== undefined && !Number.isNaN(maxAge) ? { maxAge } : {}),
                });
            }
        } catch {}
    }

    return parseApiResponse<T>(response);
}
