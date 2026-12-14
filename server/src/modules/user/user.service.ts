import {db} from "../../db";
import {userSchema} from "./user.schema";
import {eq} from "drizzle-orm";

class UserService{
    async getUserById(id: string){
        const [result] = await db
            .select({
                id: userSchema.id,
                name: userSchema.name,
                surname: userSchema.surname,
                email: userSchema.email,
                logoUrl: userSchema.logoUrl,
                country: userSchema.country,
                role: userSchema.role
            })
            .from(userSchema)
            .where(eq(userSchema.id, id))

        return result || null
    }
}

export const userServiceExample = new UserService()