import { jwtDecode } from 'jwt-decode';

export function isTokenAlive(token?: string): boolean {
    if (!token) return false;
    try {
        const { exp } = jwtDecode<{ exp?: number }>(token);
        if (!exp) return false;
        return exp * 1000 > Date.now() + 5000;
    } catch {
        return false;
    }
}