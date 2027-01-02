import {db} from "../../db";
import {filmSchema} from "./film.schema";
import {and, asc, desc, eq, gte, ilike, isNotNull, lt, notExists, sql, SQL} from "drizzle-orm";
import {DailyFilm, FilmsQuery} from "./film.type";
import {userFilmSchema} from "../user/user.schema";

class FilmService{
    private decadeRanges: Record<
        Exclude<FilmsQuery["decade"], "All Years">,
        { from?: Date; to: Date }
    > = {
        "2020s": { from: new Date("2020-01-01T00:00:00.000Z"), to: new Date("2030-01-01T00:00:00.000Z") },
        "2010s": { from: new Date("2010-01-01T00:00:00.000Z"), to: new Date("2020-01-01T00:00:00.000Z") },
        "2000s": { from: new Date("2000-01-01T00:00:00.000Z"), to: new Date("2010-01-01T00:00:00.000Z") },
        "1990s": { from: new Date("1990-01-01T00:00:00.000Z"), to: new Date("2000-01-01T00:00:00.000Z") },
        Classic: { to: new Date("1990-01-01T00:00:00.000Z") },
    };

    private buildWhere(query: FilmsQuery, userId?: string): SQL | undefined {
        const conditions: SQL[] = [];

        if (query.genre) {
            conditions.push(eq(filmSchema.genre, query.genre));
        }

        if (query.decade !== "All Years") {
            const { from, to } = this.decadeRanges[query.decade];
            if (from) {
                conditions.push(gte(filmSchema.date, from));
            }
            conditions.push(lt(filmSchema.date, to));
        }

        if (query.min_rating !== undefined) {
            conditions.push(gte(filmSchema.rating, String(query.min_rating)));
        }

        if(query.search != undefined){
            const escaped = query.search.replace(/[%_\\]/g, "\\$&");
            conditions.push(ilike(filmSchema.title, `%${escaped}%`));
        }

        if (query.hide_watched && userId) {
            conditions.push(
                notExists(
                    db
                        .select({ one: sql`1` })
                        .from(userFilmSchema)
                        .where(
                            and(
                                eq(userFilmSchema.filmId, filmSchema.id),
                                eq(userFilmSchema.userId, userId),
                                eq(userFilmSchema.role, "watched"),
                            ),
                        ),
                ),
            );
        }

        return conditions.length > 0 ? and(...conditions) : undefined;
    }

    private buildOrderBy(sort: FilmsQuery["sort"]): SQL[] {
        switch (sort) {
            case "Top Rated":
                return [desc(filmSchema.rating), asc(filmSchema.id)];

            case "Newest":
                return [sql`${filmSchema.date} DESC NULLS LAST`, asc(filmSchema.id)];

            case "Most Popular":
                return [
                    sql`(SELECT count(*) FROM ${userFilmSchema} WHERE ${userFilmSchema.filmId} = ${filmSchema.id}) DESC`,
                    desc(filmSchema.rating),
                    asc(filmSchema.id),
                ];

            case "Trending":
            default:
                return [
                    desc(filmSchema.rating),
                    sql`${filmSchema.date} DESC NULLS LAST`,
                    asc(filmSchema.id),
                ];
        }
    }

    async getFilms(userId: string, query: FilmsQuery){
        const result = await db.transaction(async (tx) => {
            const films = await tx
                .select({
                    id: filmSchema.id,
                    title: filmSchema.title,
                    date: filmSchema.date,
                    duration: filmSchema.duration,
                    postUrl: filmSchema.postUrl,
                    rating: filmSchema.rating,
                    camera: filmSchema.camera,
                    genre: filmSchema.genre,
                })
                .from(filmSchema)
                .where(this.buildWhere(query, userId))
                .orderBy(...this.buildOrderBy(query.sort))
                .limit(query.limit + 1)
                .offset(query.limit * query.page_number)

            const filmsId = films.map((film) => film.id)

            const authors =
                filmsId.length > 0
                    ? await tx.query.filmPersonSchema.findMany({
                        where: (table, { eq, inArray, and }) =>
                            and(
                                inArray(table.filmId, filmsId),
                                eq(table.role, "author"),
                            ),
                        with: {
                            person: {
                                columns: {
                                    id: true,
                                    name: true,
                                    surname: true,
                                },
                            },
                        },
                    })
                    : [];

            const authorByFilmId = new Map<
                string,
                (typeof authors)[number]["person"]
            >();

            for (const row of authors) {
                if (!authorByFilmId.has(row.filmId)) {
                    authorByFilmId.set(row.filmId, row.person);
                }
            }

            const filmsWithAuthor = films.map((film) => ({
                ...film,
                author: authorByFilmId.get(film.id) ?? null,
            }));

            return filmsWithAuthor
        })

        return result ?? null
    }

    private dailyFilm: {dayIndex: number, dailyFilm: DailyFilm | null} | null = null

    async getDailyFilm(){
        const dayIndex = Math.floor(Date.now() / 86_400_000);

        if(this.dailyFilm?.dayIndex === dayIndex){
            return this.dailyFilm.dailyFilm
        }

        const poolWhere = and(
            gte(filmSchema.rating, "8.0"),
            isNotNull(filmSchema.backdropUrl),
        );

        const result = await db.transaction(async (tx) => {
            const [{ total }] = await tx
                .select({ total: sql<number>`count(*)::int` })
                .from(filmSchema)
                .where(poolWhere);

            if (total === 0) {
                return null;
            }

            const offset = (dayIndex * 2654435761) % total;

            const [film] = await tx
                .select({
                    id: filmSchema.id,
                    title: filmSchema.title,
                    date: filmSchema.date,
                    duration: filmSchema.duration,
                    postUrl: filmSchema.postUrl,
                    backdropUrl: filmSchema.backdropUrl,
                    tagline: filmSchema.tagline,
                    rating: filmSchema.rating,
                    camera: filmSchema.camera,
                    genre: filmSchema.genre,
                    country: filmSchema.country,
                })
                .from(filmSchema)
                .where(poolWhere)
                .orderBy(asc(filmSchema.id))
                .limit(1)
                .offset(offset);

            if (!film) {
                return null;
            }

            const author = await tx.query.filmPersonSchema.findFirst({
                where: (table, { eq, and }) =>
                    and(eq(table.filmId, film.id), eq(table.role, "author")),
                with: {
                    person: {
                        columns: {
                            id: true,
                            name: true,
                            surname: true,
                        },
                    },
                },
            });

            return {
                ...film,
                author: author?.person ?? null,
            };
        });

        if(result){
            this.dailyFilm = {
                dayIndex: dayIndex,
                dailyFilm: result
            }
        }

        return result ?? null;
    }
}

export const filmServiceExample = new FilmService()