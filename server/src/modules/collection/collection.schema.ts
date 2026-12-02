import {check, pgTable, uuid, varchar, primaryKey} from "drizzle-orm/pg-core";
import {userSchema} from "../user/user.schema";
import {sql} from "drizzle-orm";
import {filmSchema} from "../film/film.schema";

export const collectionSchema = pgTable("collection", {
    id: uuid("id").defaultRandom().primaryKey(),
    title: varchar("title", {length: 30}).notNull(),
    userId: uuid("user_id").notNull().references(() => userSchema.id, {onDelete: "cascade", onUpdate: "cascade"}),
}, (table) => ([
    check("collection_title_min_length", sql`char_length(${table.title}) >= 3`),
]))

export const collectionFilmSchema = pgTable("collection_film", {
    collectionId: uuid("collection_id").notNull().references(() => collectionSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    filmId: uuid("film_id").notNull().references(() => filmSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
}, (table) => [
    primaryKey({ columns: [table.filmId, table.collectionId] }),
])