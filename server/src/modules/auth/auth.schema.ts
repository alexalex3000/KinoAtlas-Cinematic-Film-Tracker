import {pgTable, uuid, text, timestamp} from "drizzle-orm/pg-core";
import {userSchema} from "../user/user.schema";

export const sessionSchema = pgTable("session", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => userSchema.id, {onDelete: "cascade", onUpdate: "cascade"}),
    refreshToken: text("refresh_token").notNull().unique(),
    expiresAt: timestamp("expires_at", {withTimezone: true}).notNull(),
    createdAt: timestamp("created_at", {withTimezone: true}).defaultNow().notNull(),
})

export interface TokenPayload{
    role: "user" | "admin",
    id: string
}