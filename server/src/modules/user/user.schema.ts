import {check, pgTable, primaryKey, text, uuid, varchar} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";
import {filmSchema} from "../film/film.schema";
import {personSchema} from "../person/person.schema";
import {countryEnum, filmRoleEnum, personRoleEnum, userRoleEnum} from "../../db/enums";

export const userSchema = pgTable("user", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", {length: 20}).notNull(),
    surname: varchar("surname", {length: 20}).notNull(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    logoUrl: text("logo_url"),
    country: countryEnum("country").notNull(),
    role: userRoleEnum("role").default("user").notNull()
    },
    (table) => ([
        check("user_name_min_length", sql`char_length(${table.name}) >= 3`),
        check("user_surname_min_length", sql`char_length(${table.surname}) >= 3`),
    ])
)

export const userFilmSchema = pgTable("user_film", {
    userId: uuid("user_id").notNull().references(() => userSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    filmId: uuid("film_id").notNull().references(() => filmSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    role: filmRoleEnum("film_role").notNull()
},
    (table) => [
        primaryKey({columns: [table.filmId, table.userId, table.role]})
    ]
)

export const userFavoritePersonSchema = pgTable("user_person", {
    userId: uuid("user_id").notNull().references(() => userSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    personId: uuid("person_id").notNull().references(() => personSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    role: personRoleEnum("role").notNull()
},
    (table) => [
        primaryKey({columns: [table.personId, table.userId, table.role]})
    ]
)