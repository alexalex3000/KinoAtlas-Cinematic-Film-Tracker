export interface OAuthProfile {
    provider: "google" | "github";
    providerAccountId: string;
    email: string;
    name: string;
    surname: string | null;
    logoUrl: string | null;
}

function normalizeName(raw: string): string {
    const cleaned = raw.trim().slice(0, 20);
    if (!cleaned) {
        return "User";
    }
    return cleaned.length >= 3 ? cleaned : `${cleaned}usr`;
}

function normalizeSurname(raw?: string | null): string | null {
    if (!raw) {
        return null;
    }
    const cleaned = raw.trim().slice(0, 20);
    return cleaned.length >= 3 ? cleaned : null;
}

export function getGoogleAuthUrl(state: string): string {
    const params = new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,
        redirect_uri: `${process.env.SERVER_URL}/api/v1/auth/google/callback`,
        response_type: "code",
        scope: "openid email profile",
        state,
        prompt: "select_account",
    });

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export async function getGoogleProfile(code: string): Promise<OAuthProfile> {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body: new URLSearchParams({
            code,
            client_id: process.env.GOOGLE_CLIENT_ID!,
            client_secret: process.env.GOOGLE_CLIENT_SECRET!,
            redirect_uri: `${process.env.SERVER_URL}/api/v1/auth/google/callback`,
            grant_type: "authorization_code",
        }),
    });

    if (!tokenRes.ok) {
        throw new Error("Failed to exchange Google code");
    }

    const tokenData = (await tokenRes.json()) as {access_token: string};

    const userRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: {Authorization: `Bearer ${tokenData.access_token}`},
    });

    if (!userRes.ok) {
        throw new Error("Failed to fetch Google user");
    }

    const user = (await userRes.json()) as {
        sub: string;
        email: string;
        email_verified: boolean;
        given_name?: string;
        family_name?: string;
        name?: string;
        picture?: string;
    };

    if (!user.email || !user.email_verified) {
        throw new Error("Google email is not verified");
    }

    return {
        provider: "google",
        providerAccountId: user.sub,
        email: user.email.toLowerCase(),
        name: normalizeName(user.given_name ?? user.name ?? "User"),
        surname: normalizeSurname(user.family_name),
        logoUrl: user.picture ?? null,
    };
}

export function getGithubAuthUrl(state: string): string {
    const params = new URLSearchParams({
        client_id: process.env.GITHUB_CLIENT_ID!,
        redirect_uri: `${process.env.SERVER_URL}/api/v1/auth/github/callback`,
        scope: "read:user user:email",
        state,
    });

    return `https://github.com/login/oauth/authorize?${params.toString()}`;
}

export async function getGithubProfile(code: string): Promise<OAuthProfile> {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify({
            client_id: process.env.GITHUB_CLIENT_ID!,
            client_secret: process.env.GITHUB_CLIENT_SECRET!,
            redirect_uri: `${process.env.SERVER_URL}/api/v1/auth/github/callback`,
            code,
        }),
    });

    if (!tokenRes.ok) {
        throw new Error("Failed to exchange GitHub code");
    }

    const tokenData = (await tokenRes.json()) as {access_token?: string};

    if (!tokenData.access_token) {
        throw new Error("Missing GitHub access token");
    }

    const authHeaders = {
        Authorization: `Bearer ${tokenData.access_token}`,
        Accept: "application/vnd.github+json",
    };

    const [userRes, emailsRes] = await Promise.all([
        fetch("https://api.github.com/user", {headers: authHeaders}),
        fetch("https://api.github.com/user/emails", {headers: authHeaders}),
    ]);

    if (!userRes.ok || !emailsRes.ok) {
        throw new Error("Failed to fetch GitHub user");
    }

    const user = (await userRes.json()) as {
        id: number;
        login: string;
        name: string | null;
        avatar_url: string | null;
    };

    const emails = (await emailsRes.json()) as Array<{
        email: string;
        primary: boolean;
        verified: boolean;
    }>;

    const primaryEmail = emails.find((e) => e.primary && e.verified) ?? emails.find((e) => e.verified);

    if (!primaryEmail) {
        throw new Error("GitHub verified email not found");
    }

    const nameParts = (user.name?.trim() || user.login).trim().split(/\s+/);

    return {
        provider: "github",
        providerAccountId: String(user.id),
        email: primaryEmail.email.toLowerCase(),
        name: normalizeName(nameParts[0] ?? user.login),
        surname: normalizeSurname(nameParts.slice(1).join(" ")),
        logoUrl: user.avatar_url ?? null,
    };
}