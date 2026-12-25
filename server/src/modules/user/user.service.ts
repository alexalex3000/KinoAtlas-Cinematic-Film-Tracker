import {db} from "../../db";
import {userSchema} from "./user.schema";
import {eq} from "drizzle-orm";
import {collectionSchema} from "../collection/collection.schema";
import {User} from "./user.type";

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
}

export const userServiceExample = new UserService()