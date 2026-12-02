import {check, pgEnum, pgTable, primaryKey, text, uuid, varchar} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";
import {countryEnum, filmSchema, roleEnum} from "../film/film.schema";
import {personSchema} from "../person/person.schema";

export const userSchema = pgTable("user", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", {length: 20}).notNull(),
    surname: varchar("surname", {length: 20}).notNull(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    logoUrl: text("logo_url"),
    country: countryEnum("country").notNull()
},
    (table) => ([
        check("name_min_length", sql`char_length(${table.name}) >= 3`),
        check("surname_min_length", sql`char_length(${table.surname}) >= 3`),
    ])
)

export const filmRole = pgEnum("film_role", ["favorite", "watched", "wanted"])

export const userFilmSchema = pgTable("user_film", {
    userId: uuid("user_id").references(() => userSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    filmId: uuid("film_id").references(() => filmSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    role: filmRole("film_role").notNull()
},
    (table) => [
        primaryKey({columns: [table.filmId, table.userId]})
    ]
)

export const userFavoritePerson = pgTable("user_person", {
    userId: uuid("user_id").references(() => userSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    personId: uuid("person_id").references(() => personSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    role: roleEnum("role").notNull()
},
    (table) => [
        primaryKey({columns: [table.personId, table.userId]})
    ]
)