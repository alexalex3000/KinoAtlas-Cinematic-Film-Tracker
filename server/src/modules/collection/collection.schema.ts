import {pgTable, uuid} from "drizzle-orm/pg-core";
import {userSchema} from "../user/user.schema";

export const collectionSchema = pgTable("collection", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").references(() => userSchema.id, {onDelete: "cascade", onUpdate: "cascade"}),
})