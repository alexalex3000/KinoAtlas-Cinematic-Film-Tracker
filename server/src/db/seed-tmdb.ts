import { db, client } from "./index";
import { filmPersonSchema, filmSchema } from "../modules/film/film.schema";
import { personSchema } from "../modules/person/person.schema";
import { countryEnum, filmCameraEnum, filmGenreEnum } from "./enums";

const TMDB_BASE = "https://api.themoviedb.org/3";
const POSTER_BASE = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280";
const AVATAR_BASE = "https://image.tmdb.org/t/p/w300";

const PAGES_TO_FETCH = 25;
const ACTORS_PER_FILM = 10;
const CONCURRENCY = 8;

const TOKEN = process.env.TMDB_ACCESS_TOKEN;

if (!TOKEN) {
    throw new Error("Missing TMDB_ACCESS_TOKEN in .env.local");
}

type CountryValue = (typeof countryEnum.enumValues)[number];
type GenreValue = (typeof filmGenreEnum.enumValues)[number];
type CameraValue = (typeof filmCameraEnum.enumValues)[number];

const COUNTRY_SET = new Set<string>(countryEnum.enumValues);

const COUNTRY_ALIASES: Record<string, CountryValue> = {
    "United States of America": "United States",
    "Czech Republic": "Czechia",
    "Soviet Union": "Russia",
    "Cote D'Ivoire": "Ivory Coast",
    "Palestinian Territory": "Palestine",
    "Macedonia": "North Macedonia",
};

const GENRE_MAP: Record<string, GenreValue> = {
    "Science Fiction": "Sci-Fi",
    Thriller: "Thriller",
    Drama: "Drama",
    Mystery: "Noir",
    Animation: "Animation",
    Horror: "Horror",
    Documentary: "Documentary",
    History: "Biography",
    Crime: "Crime",
    Romance: "Romance",
    Action: "Thriller",
    Adventure: "Sci-Fi",
    Fantasy: "Sci-Fi",
    War: "Drama",
    Comedy: "Drama",
    Family: "Animation",
    Music: "Biography",
    Western: "Drama",
};

async function tmdbFetch<T>(endpoint: string): Promise<T> {
    const res = await fetch(`${TMDB_BASE}${endpoint}`, {
        headers: {
            Authorization: `Bearer ${TOKEN}`,
            Accept: "application/json",
        },
    });

    if (!res.ok) {
        throw new Error(`TMDB ${res.status} on ${endpoint}`);
    }

    return res.json() as Promise<T>;
}

async function runPool<T, R>(
    items: T[],
    limit: number,
    worker: (item: T) => Promise<R>
): Promise<R[]> {
    const results: R[] = [];
    for (let i = 0; i < items.length; i += limit) {
        const slice = items.slice(i, i + limit);
        const batch = await Promise.all(slice.map(worker));
        results.push(...batch);
    }
    return results;
}

function mapCountry(countries?: Array<{ name: string }>): CountryValue {
    for (const c of countries ?? []) {
        const normalized = COUNTRY_ALIASES[c.name] ?? c.name;
        if (COUNTRY_SET.has(normalized)) {
            return normalized as CountryValue;
        }
    }
    return "United States";
}

function mapGenre(genres?: Array<{ name: string }>): GenreValue {
    for (const g of genres ?? []) {
        if (GENRE_MAP[g.name]) {
            return GENRE_MAP[g.name];
        }
    }
    return "Drama";
}

function pickCamera(releaseYear: number, index: number): CameraValue {
    if (releaseYear < 2005) {
        return "35mm Film";
    }
    return filmCameraEnum.enumValues[index % filmCameraEnum.enumValues.length];
}

function splitName(fullName: string): { name: string; surname: string } | null {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length < 2) {
        return null;
    }

    const name = parts[0].slice(0, 20);
    const surname = parts.slice(1).join(" ").slice(0, 20);

    if (name.length < 3 || surname.length < 3) {
        return null;
    }

    return { name, surname };
}

interface TmdbListResponse {
    results: Array<{ id: number }>;
}

interface TmdbMovieDetail {
    id: number;
    title: string;
    release_date: string;
    runtime: number | null;
    poster_path: string | null;
    backdrop_path: string | null;
    tagline: string | null;
    vote_average: number;
    genres: Array<{ name: string }>;
    production_countries: Array<{ name: string }>;
    credits: {
        cast: Array<{ id: number; name: string }>;
        crew: Array<{ id: number; name: string; job: string }>;
    };
}

interface TmdbPersonDetail {
    id: number;
    name: string;
    profile_path: string | null;
    birthday: string | null;
    place_of_birth: string | null;
    biography: string;
    known_for_department: string;
    popularity: number;
}

async function seedFromTmdb() {
    const pageNumbers = Array.from({ length: PAGES_TO_FETCH }, (_, i) => i + 1);
    const pages = await runPool(pageNumbers, 4, (page) =>
        tmdbFetch<TmdbListResponse>(`/movie/top_rated?language=en-US&page=${page}`)
    );

    const movieIds = Array.from(
        new Set(pages.flatMap((p) => p.results.map((m) => m.id)))
    );

    const movieDetails = await runPool(movieIds, CONCURRENCY, (id) =>
        tmdbFetch<TmdbMovieDetail>(`/movie/${id}?language=en-US&append_to_response=credits`)
    );

    const validMovies = movieDetails.filter(
        (m) => m.title.trim().length >= 3 && m.poster_path && (m.runtime ?? 0) > 0
    );

    const personTmdbIds = new Set<number>();
    const rawCredits: Array<{
        movieTmdbId: number;
        personTmdbId: number;
        role: "actor" | "author";
    }> = [];

    for (const movie of validMovies) {
        const directors = movie.credits.crew
            .filter((c) => c.job === "Director")
            .slice(0, 2);

        for (const d of directors) {
            if (splitName(d.name)) {
                personTmdbIds.add(d.id);
                rawCredits.push({
                    movieTmdbId: movie.id,
                    personTmdbId: d.id,
                    role: "author",
                });
            }
        }

        const actors = movie.credits.cast.slice(0, ACTORS_PER_FILM);
        for (const a of actors) {
            if (splitName(a.name)) {
                personTmdbIds.add(a.id);
                rawCredits.push({
                    movieTmdbId: movie.id,
                    personTmdbId: a.id,
                    role: "actor",
                });
            }
        }
    }

    const personDetails = await runPool(
        Array.from(personTmdbIds),
        CONCURRENCY,
        (id) => tmdbFetch<TmdbPersonDetail>(`/person/${id}?language=en-US`)
    );

    await db.transaction(async (tx) => {
        const personUuidByTmdb = new Map<number, string>();
        const filmUuidByTmdb = new Map<number, string>();

        for (const p of personDetails) {
            const parsed = splitName(p.name);
            if (!parsed) {
                continue;
            }

            const rating = Math.min(9.9, Math.max(6.5, 6.8 + p.popularity / 25)).toFixed(1);

            const [inserted] = await tx
                .insert(personSchema)
                .values({
                    name: parsed.name,
                    surname: parsed.surname,
                    avatar: p.profile_path ? `${AVATAR_BASE}${p.profile_path}` : null,
                    birthDate: p.birthday ? new Date(p.birthday) : null,
                    birthPlace: p.place_of_birth,
                    bio: p.biography ? p.biography.slice(0, 1000) : null,
                    professions: p.known_for_department ? [p.known_for_department] : ["Actor"],
                    rating,
                })
                .returning({ id: personSchema.id });

            personUuidByTmdb.set(p.id, inserted.id);
        }

        for (let i = 0; i < validMovies.length; i++) {
            const m = validMovies[i];
            const releaseDate = m.release_date ? new Date(m.release_date) : null;
            const releaseYear = releaseDate ? releaseDate.getFullYear() : 2020;

            const [inserted] = await tx
                .insert(filmSchema)
                .values({
                    title: m.title.trim(),
                    date: releaseDate,
                    duration: m.runtime ?? 120,
                    postUrl: `${POSTER_BASE}${m.poster_path}`,
                    backdropUrl: m.backdrop_path ? `${BACKDROP_BASE}${m.backdrop_path}` : null,
                    tagline: m.tagline?.trim() || null,
                    rating: Math.min(9.9, Math.max(1.0, m.vote_average)).toFixed(1),
                    camera: pickCamera(releaseYear, i),
                    genre: mapGenre(m.genres),
                    country: mapCountry(m.production_countries),
                })
                .returning({ id: filmSchema.id });

            filmUuidByTmdb.set(m.id, inserted.id);
        }

        const creditRows = rawCredits
            .map((c) => {
                const filmId = filmUuidByTmdb.get(c.movieTmdbId);
                const personId = personUuidByTmdb.get(c.personTmdbId);
                if (!filmId || !personId) {
                    return null;
                }
                return { filmId, personId, role: c.role };
            })
            .filter((row): row is NonNullable<typeof row> => row !== null);

        for (let i = 0; i < creditRows.length; i += 200) {
            await tx
                .insert(filmPersonSchema)
                .values(creditRows.slice(i, i + 200))
                .onConflictDoNothing();
        }

        console.log(
            `TMDB seed completed: ${personUuidByTmdb.size} persons, ${filmUuidByTmdb.size} films, ${creditRows.length} credits.`
        );
    });
}

seedFromTmdb()
    .catch((err) => {
        console.error("TMDB seed failed:", err);
        process.exit(1);
    })
    .finally(async () => {
        await client.end();
    });