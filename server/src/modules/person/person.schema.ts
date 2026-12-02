import {check, decimal, pgTable, text, timestamp, uuid, varchar} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";

export const personSchema = pgTable("person", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", {length: 20}).notNull(),
    surname: varchar("surname", {length: 20}).notNull(),
    avatar: text("avatar"),
    birthDate: timestamp("birth_date", {withTimezone: true}),
    birthPlace: varchar("birth_place"),
    bio: varchar("bio"),
    professions: varchar("professions").array(),
    rating: decimal("rating", { precision: 3, scale: 1 }).notNull(),

}, (table) => [
    check("person_name_min_length", sql`char_length(${table.name}) >= 3`),
    check("person_surname_min_length", sql`char_length(${table.surname}) >= 3`),
])