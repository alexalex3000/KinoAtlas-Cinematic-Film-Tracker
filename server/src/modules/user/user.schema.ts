import {
    check,
    decimal,
    integer,
    pgTable,
    primaryKey,
    text,
    timestamp,
    uuid,
    varchar
} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";
import {filmSchema} from "../film/film.schema";
import {personSchema} from "../person/person.schema";
import {countryEnum, filmRoleEnum, oauthProviderEnum, personRoleEnum, userRoleEnum} from "../../db/enums";

export const userSchema = pgTable("user", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", {length: 20}).notNull(),
    surname: varchar("surname", {length: 20}),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: text("password_hash"),
    logoUrl: text("logo_url"),
    country: countryEnum("country"),
    role: userRoleEnum("role").default("user").notNull(),
    emailVerifiedAt: timestamp("email_verified_at", { withTimezone: true }),
    },
    (table) => ([
        check("user_name_min_length", sql`char_length(${table.name}) >= 3`),
        check("user_surname_min_length", sql`${table.surname} IS NULL OR char_length(${table.surname}) >= 3`),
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

export const userFilmRatingSchema = pgTable("user_film_rating", {
    userId: uuid("user_id").notNull().references(() => userSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    filmId: uuid("film_id").notNull().references(() => filmSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    rating: decimal("rating", { precision: 3, scale: 1, mode: "number" }).notNull(),
}, (table) => [
    primaryKey({columns: [table.userId, table.filmId]}),
    check("user_film_rating_range", sql`${table.rating} >= 0.5 AND ${table.rating} <= 10.0`)
])

export const oauthAccountSchema = pgTable(
    "oauth_account",
    {
        provider: oauthProviderEnum("provider").notNull(),
        providerAccountId: text("provider_account_id").notNull(),
        userId: uuid("user_id")
            .notNull()
            .references(() => userSchema.id, { onDelete: "cascade", onUpdate: "cascade" }),
    },
    (table) => [
        primaryKey({ columns: [table.provider, table.providerAccountId] }),
    ]
);

export const userFavoritePersonSchema = pgTable("user_person", {
    userId: uuid("user_id").notNull().references(() => userSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    personId: uuid("person_id").notNull().references(() => personSchema.id, {onUpdate: "cascade", onDelete: "cascade"}),
    role: personRoleEnum("role").notNull()
},
    (table) => [
        primaryKey({columns: [table.personId, table.userId, table.role]})
    ]
)

export const userVerificationCodeSchema = pgTable("user_code", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => userSchema.id, { onDelete: "cascade", onUpdate: "cascade" }),
    codeHash: text("code_hash").notNull(),
    attempts: integer("attempts").default(0).notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
})