import { asc, eq, inArray } from "drizzle-orm";
import { db } from "../../db";
import { collectionFilmSchema, collectionSchema } from "./collection.schema";
import { filmSchema } from "../film/film.schema";

class CollectionService {
    async getUserCollections(userId: string) {
        const result = db.transaction(async (tx) => {
            const collections = await tx
                .select()
                .from(collectionSchema)
                .where(eq(collectionSchema.userId, userId))
                .orderBy(asc(collectionSchema.title));

            if (collections.length === 0) {
                return [];
            }

            const collectionIds = collections.map((col) => col.id);

            const rows = await tx
                .select({
                    collectionId: collectionFilmSchema.collectionId,
                    film: filmSchema,
                })
                .from(collectionFilmSchema)
                .innerJoin(filmSchema, eq(collectionFilmSchema.filmId, filmSchema.id))
                .where(inArray(collectionFilmSchema.collectionId, collectionIds));

            const filmsByCollectionId = new Map<
                string,
                Array<typeof filmSchema.$inferSelect>
            >();

            for (const row of rows) {
                const list = filmsByCollectionId.get(row.collectionId) ?? [];
                list.push(row.film);
                filmsByCollectionId.set(row.collectionId, list);
            }

            return collections.map((collection) => ({
                ...collection,
                films: filmsByCollectionId.get(collection.id) ?? [],
            }));
        });

        return result ?? null
    }
}

export const collectionServiceExample = new CollectionService();