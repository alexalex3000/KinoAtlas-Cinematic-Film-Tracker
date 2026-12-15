import { NextRequest, NextResponse } from 'next/server';
import {isTokenAlive} from "@/shared/utils/check-token";

const BACKEND_URL = process.env.SERVER_ENDPOINT || 'http://localhost:4000/api/v1';

export async function proxy(request: NextRequest) {
    const refreshToken = request.cookies.get('refreshToken')?.value;
    const accessToken = request.cookies.get('accessToken')?.value;
    const { pathname } = request.nextUrl;

    const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup');
    const accessAlive = isTokenAlive(accessToken)
    const refreshAlive = isTokenAlive(refreshToken)

    if (isAuthPage) {
        if (accessAlive) {
            return NextResponse.redirect(new URL('/films/catalog', request.url));
        }

        if(request.nextUrl.searchParams.get("logout") === "1"){
            const res = NextResponse.next()

            res.cookies.delete("refreshToken");
            res.cookies.delete("accessToken");

            return res
        }

        if (refreshToken && refreshAlive) {
            try {
                const refreshRes = await fetch(`${BACKEND_URL}/auth/refresh`, {
                    method: 'POST',
                    headers: {
                        Cookie: request.headers.get('cookie') || `refreshToken=${refreshToken}`,
                    },
                    cache: 'no-store',
                });

                console.log(request.headers.get('cookie') || `refreshToken=${refreshToken}`)

                if (refreshRes.ok) {
                    const setCookies = refreshRes.headers.getSetCookie();

                    const updatedCookies = new Map<string, string>();
                    request.cookies.getAll().forEach((c) => updatedCookies.set(c.name, c.value));

                    setCookies.forEach((cookieStr) => {
                        const [nameValue] = cookieStr.split(';');
                        const [name, ...valParts] = nameValue.split('=');
                        if (name && valParts.length > 0) {
                            updatedCookies.set(name.trim(), valParts.join('=').trim());
                        }
                    });

                    const response = NextResponse.redirect(new URL('/films/catalog', request.url));

                    setCookies.forEach((cookieStr) => {
                        response.headers.append('Set-Cookie', cookieStr);
                    });
                    return response
                }
            } catch (error) {
                console.error('[Middleware] Refresh fetch failed:', error);
            }
        }

        return NextResponse.next();
    }

    const redirectToLogin = () => {
        const redirectResponse = NextResponse.redirect(new URL('/login', request.url));
        redirectResponse.cookies.set('accessToken', '', { path: '/', maxAge: 0 });
        redirectResponse.cookies.set('refreshToken', '', { path: '/', maxAge: 0 });
        return redirectResponse;
    };

    if (!accessToken && !refreshToken) {
        return redirectToLogin();
    }

    if (!accessAlive && !refreshAlive) {
        return redirectToLogin();
    }

    if (!accessToken && refreshToken) {
        try {
            const refreshRes = await fetch(`${BACKEND_URL}/auth/refresh`, {
                method: 'POST',
                headers: {
                    Cookie: request.headers.get('cookie') || `refreshToken=${refreshToken}`,
                },
                cache: 'no-store',
            });

            if (refreshRes.ok) {
                const setCookies = refreshRes.headers.getSetCookie();

                const updatedCookies = new Map<string, string>();
                request.cookies.getAll().forEach((c) => updatedCookies.set(c.name, c.value));

                setCookies.forEach((cookieStr) => {
                    const [nameValue] = cookieStr.split(';');
                    const [name, ...valParts] = nameValue.split('=');
                    if (name && valParts.length > 0) {
                        updatedCookies.set(name.trim(), valParts.join('=').trim());
                    }
                });

                const mergedCookieHeader = Array.from(updatedCookies.entries())
                    .map(([k, v]) => `${k}=${v}`)
                    .join('; ');

                const requestHeaders = new Headers(request.headers);
                requestHeaders.set('cookie', mergedCookieHeader);

                const response = NextResponse.next({
                    request: {
                        headers: requestHeaders,
                    },
                });

                setCookies.forEach((cookieStr) => {
                    response.headers.append('Set-Cookie', cookieStr);
                });

                return response;
            }
        } catch (error) {
            console.error('[Middleware] Refresh fetch failed:', error);
        }

        return redirectToLogin();
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/films/:path*', '/profile', '/profile/:path*', '/login', '/signup']
};