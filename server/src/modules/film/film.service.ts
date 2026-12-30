import {db} from "../../db";
import {filmSchema} from "./film.schema";
import {asc} from "drizzle-orm";

class FilmService{
    async getFilms(limit: number, pageNumber: number){
        const result = await db.transaction(async (tx) => {
            const films = await tx
                .select()
                .from(filmSchema)
                .limit(limit + 1)
                .offset(limit * pageNumber)
                .orderBy(asc(filmSchema.id))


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
                            person: true,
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
}

export const filmServiceExample = new FilmService()