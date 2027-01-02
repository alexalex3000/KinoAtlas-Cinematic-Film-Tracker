import {db} from "../../db";
import {userFilmRatingSchema, userFilmSchema, userSchema} from "./user.schema";
import {and, eq} from "drizzle-orm";
import {collectionSchema} from "../collection/collection.schema";
import {filmSchema} from "../film/film.schema";
import {HttpError} from "../../middleware/error.middleware";
import {User, UserFilmStatus} from "./user.type";
import {UserFilmCondition} from "../../db/enums";

export const SAFE_USER_COLUMNS = {
    id: userSchema.id,
    name: userSchema.name,
    surname: userSchema.surname,
    email: userSchema.email,
    logoUrl: userSchema.logoUrl,
    country: userSchema.country,
    role: userSchema.role,
    emailVerifiedAt: userSchema.emailVerifiedAt,
};

class UserService{
    async getUserById(id: string){
        const [result] = await db
            .select(SAFE_USER_COLUMNS)
            .from(userSchema)
            .where(eq(userSchema.id, id))

        return result ?? null
    }

    async getUserStats(id: string){
        const filmRoles = await db.query.userFilmSchema.findMany({
            where: (user, {eq}) => eq(user.userId, id),
            columns: {
                filmId: true,
                role: true
            },

            with: {
                film: true
            }
        })

        const collectionsData = await db
            .select()
            .from(collectionSchema)
            .where(eq(collectionSchema.userId, id))

        const watched = filmRoles.filter((film) => film.role === "watched").length
        const favorite = filmRoles.filter((film) => film.role === "favorite").length
        const wanted = filmRoles.filter((film) => film.role === "wanted").length

        const result = {
            watched,
            favorite,
            wanted,
            collections: collectionsData.length,
        }

        return result || null
    }

    async changeUser(id: string, userData: Partial<User>){
        const [updatedUser] = await db
            .update(userSchema)
            .set({
                ...userData
            })
            .where(eq(userSchema.id, id))
            .returning(SAFE_USER_COLUMNS)

        return updatedUser ?? null
    }

    async changeAvatar(id: string, logoUrl: string | null) {
        const [updatedUser] = await db
            .update(userSchema)
            .set({
                logoUrl
            })
            .where(eq(userSchema.id, id))
            .returning(SAFE_USER_COLUMNS)

        return updatedUser ?? null
    }

    async changeFilmStatus(userId: string, filmId: string, filmRole: UserFilmCondition) {
        return db.transaction(async (tx) => {
            const deleted = await tx
                .delete(userFilmSchema)
                .where(
                    and(
                        eq(userFilmSchema.userId, userId),
                        eq(userFilmSchema.filmId, filmId),
                        eq(userFilmSchema.role, filmRole),
                    ),
                )
                .returning({ filmId: userFilmSchema.filmId });

            if (deleted.length > 0) {
                return { role: filmRole, active: false };
            }

            const [film] = await tx
                .select({ id: filmSchema.id })
                .from(filmSchema)
                .where(eq(filmSchema.id, filmId))
                .limit(1);

            if (!film) {
                throw new HttpError(404, "Film not found");
            }

            await tx
                .insert(userFilmSchema)
                .values({ userId, filmId, role: filmRole })
                .onConflictDoNothing();

            return { role: filmRole, active: true };
        });
    }

    async getUserFilmStatus(userId: string, filmId: string){
        const stats = await db
            .select()
            .from(userFilmSchema)
            .where(and(
                eq(userFilmSchema.userId, userId),
                eq(userFilmSchema.filmId, filmId),
            ))

        const result: UserFilmStatus = {
            watched: false,
            wanted: false,
            favorite: false
        }

        stats.forEach((stat) => {
            if(stat.role === "watched"){
                result.watched = true
            }

            if(stat.role === "wanted"){
                result.wanted = true
            }

            if(stat.role === "favorite"){
                result.favorite = true
            }
        })

        return result
    }

    async rateFilm(userId: string, filmId: string, rating: number){
        const [film] = await db
            .select({ id: filmSchema.id })
            .from(filmSchema)
            .where(eq(filmSchema.id, filmId))
            .limit(1);

        if (!film) {
            throw new HttpError(404, "Film not found");
        }

        const [saved] = await db
            .insert(userFilmRatingSchema)
            .values({
                userId,
                filmId,
                rating
            })
            .onConflictDoUpdate({
                target: [userFilmRatingSchema.userId, userFilmRatingSchema.filmId],
                set: { rating }
            })
            .returning({ rating: userFilmRatingSchema.rating });

        return saved.rating;
    }

    async getUserFilmRating(userId: string, filmId: string){
        const [result] = await db
            .select({ rating: userFilmRatingSchema.rating })
            .from(userFilmRatingSchema)
            .where(and(
                eq(userFilmRatingSchema.userId, userId),
                eq(userFilmRatingSchema.filmId, filmId),
            ))
            .limit(1);

        return result?.rating ?? null;
    }
}

export const userServiceExample = new UserService()