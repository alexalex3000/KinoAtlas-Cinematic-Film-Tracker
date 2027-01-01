import {check, decimal, integer, pgTable, text, timestamp, uuid, varchar, primaryKey} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";
import {personSchema} from "../person/person.schema";
import {countryEnum, filmCameraEnum, filmGenreEnum, personRoleEnum,} from "../../db/enums";

export const filmSchema = pgTable("film", {
        id: uuid("id").defaultRandom().primaryKey(),
        title: varchar("title").notNull(),
        date: timestamp("date", {withTimezone: true}),
        duration: integer("duration").notNull(),
        postUrl: text("post_url").notNull(),
        backdropUrl: text("backdrop_url"),
        tagline: text("tagline"),
        rating: decimal("rating", { precision: 3, scale: 1 }).notNull(),
        camera: filmCameraEnum("camera"),
        genre: filmGenreEnum("genre").notNull(),
        country: countryEnum("country").notNull()
    },
    (table) => ([
        check("film_title_min_length", sql`char_length(${table.title}) >= 3`),
    ])
)

export const filmPersonSchema = pgTable("film_person", {
        filmId: uuid("film_id").notNull().references(() => filmSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
        personId: uuid("person_id").notNull().references(() => personSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
        role: personRoleEnum("role").notNull(),
    },
    (table) => [
        primaryKey({ columns: [table.filmId, table.personId, table.role] }),
    ]
)