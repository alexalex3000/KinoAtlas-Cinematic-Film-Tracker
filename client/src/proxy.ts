import { NextRequest, NextResponse } from 'next/server';
import {isTokenAlive} from "@/shared/utils/check-token";

const BACKEND_URL = process.env.SERVER_ENDPOINT || 'http://localhost:4000/api/v1';

type RefreshStatus =
    {status: "ok", setCookies: string[]} |
    {status: "unauthorized"} |
    {status: "server_error"}

const queryToRefresh = new Map<string, Promise<RefreshStatus>>()

async function doRefresh(headers: string, refreshToken: string): Promise<RefreshStatus>{
    try{
        const res = await fetch(`${BACKEND_URL}/auth/refresh`, {
            method: 'POST',
            headers: {
                Cookie: headers || `refreshToken=${refreshToken}`,
            },
            cache: 'no-store',
        });

        if(res.ok){
            return {status: "ok", setCookies: res.headers.getSetCookie()}
        }

        if(res.status === 401 || res.status === 403){
            return {status: "unauthorized"};
        }

        return {status: "server_error"};
    } catch (e){
        return {status: "server_error"}
    }
}

function refresh(headers: string, refreshToken: string){
    const isQueryExist = queryToRefresh.get(refreshToken)

    if(isQueryExist) return isQueryExist

    const res = doRefresh(headers, refreshToken)
    queryToRefresh.set(refreshToken, res)

    res.then((result) => {
        if(result.status === "ok"){
            setTimeout(() => queryToRefresh.delete(refreshToken), 2000)
        }
        else{
            queryToRefresh.delete(refreshToken)
        }
    })

    return res
}

export async function proxy(request: NextRequest) {
    const refreshToken = request.cookies.get('refreshToken')?.value;
    const accessToken = request.cookies.get('accessToken')?.value;
    const { pathname } = request.nextUrl;

    const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup');
    const accessAlive = isTokenAlive(accessToken)
    const refreshAlive = isTokenAlive(refreshToken)

    if (isAuthPage) {
        if (request.nextUrl.searchParams.get("logout") === "1") {
            const res =NextResponse.redirect(new URL('/login', request.url))

            res.cookies.delete("refreshToken");
            res.cookies.delete("accessToken");

            return res;
        }

        if (accessAlive) {
            return NextResponse.redirect(new URL('/films/catalog', request.url));
        }

        if (refreshToken && refreshAlive) {
            const refreshRes = await refresh(request.headers.get('cookie') || "", refreshToken)

            if (refreshRes.status === "ok") {
                const response = NextResponse.redirect(new URL('/films/catalog', request.url));
                refreshRes.setCookies.forEach((cookieStr) => {
                    response.headers.append('Set-Cookie', cookieStr);
                });
                return response;
            }


            else if (refreshRes.status === "unauthorized"){
                const response = NextResponse.next()

                response.cookies.delete("refreshToken");
                response.cookies.delete("accessToken");

                return response
            }

            else if(refreshRes.status === "server_error"){
                console.log("Server is not available")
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

    if (!accessAlive && refreshAlive && refreshToken) {
        const refreshRes = await refresh(request.headers.get('cookie') || "", refreshToken)

        if (refreshRes.status === "ok") {
            const setCookies = refreshRes.setCookies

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
        else if(refreshRes.status === "server_error"){
            console.log("Server is not available")

            return NextResponse.redirect(new URL('/login', request.url));
        }

        return redirectToLogin();
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/films/:path*', '/person/:path*', '/profile', '/profile/:path*', '/login', '/signup']
};