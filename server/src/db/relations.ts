import { relations } from "drizzle-orm";
import {sessionSchema} from "../modules/auth/auth.schema";
import {collectionFilmSchema, collectionSchema} from "../modules/collection/collection.schema";
import {
    userFavoritePersonSchema, userFilmRatingSchema,
    userFilmSchema,
    userSchema,
    userVerificationCodeSchema
} from "../modules/user/user.schema";
import {filmPersonSchema, filmSchema} from "../modules/film/film.schema";
import {personSchema} from "../modules/person/person.schema";

export const userRelations = relations(userSchema, ({ one,many }) => ({
    sessions: many(sessionSchema),
    collections: many(collectionSchema),
    userFilms: many(userFilmSchema),
    userPersons: many(userFavoritePersonSchema),
    userVerificationCode: one(userVerificationCodeSchema),
    userFilmsRating: many(userFilmRatingSchema)
}));

export const sessionRelations = relations(sessionSchema, ({ one }) => ({
    user: one(userSchema, {
        fields: [sessionSchema.userId],
        references: [userSchema.id],
    }),
}));

export const collectionRelations = relations(collectionSchema, ({ one, many }) => ({
    user: one(userSchema, {
        fields: [collectionSchema.userId],
        references: [userSchema.id],
    }),
    collectionFilmSchemas: many(collectionFilmSchema),
}));

export const collectionFilmSchemaRelations = relations(collectionFilmSchema, ({ one }) => ({
    collection: one(collectionSchema, {
        fields: [collectionFilmSchema.collectionId],
        references: [collectionSchema.id],
    }),
    film: one(filmSchema, {
        fields: [collectionFilmSchema.filmId],
        references: [filmSchema.id],
    }),
}));

export const filmRelations = relations(filmSchema, ({ many }) => ({
    filmPersons: many(filmPersonSchema),
    collectionFilmSchemas: many(collectionFilmSchema),
    userFilms: many(userFilmSchema),
    userFilmsRating: many(userFilmRatingSchema)
}));

export const personRelations = relations(personSchema, ({ many }) => ({
    filmPersons: many(filmPersonSchema),
    userPersons: many(userFavoritePersonSchema),
}));

export const filmPersonRelations = relations(filmPersonSchema, ({ one }) => ({
    film: one(filmSchema, {
        fields: [filmPersonSchema.filmId],
        references: [filmSchema.id],
    }),
    person: one(personSchema, {
        fields: [filmPersonSchema.personId],
        references: [personSchema.id],
    }),
}));

export const userFilmRelations = relations(userFilmSchema, ({ one }) => ({
    user: one(userSchema, {
        fields: [userFilmSchema.userId],
        references: [userSchema.id],
    }),
    film: one(filmSchema, {
        fields: [userFilmSchema.filmId],
        references: [filmSchema.id],
    }),
}));

export const userPersonRelations = relations(userFavoritePersonSchema, ({ one }) => ({
    user: one(userSchema, {
        fields: [userFavoritePersonSchema.userId],
        references: [userSchema.id],
    }),
    person: one(personSchema, {
        fields: [userFavoritePersonSchema.personId],
        references: [personSchema.id],
    }),
}));

export const userVerificationCodeRelation = relations(userVerificationCodeSchema, ({ one }) => ({
    user: one(userSchema, {
        fields: [userVerificationCodeSchema.userId],
        references: [userSchema.id]
    })
}))

export const userFilmsRatingRelation = relations(userFilmRatingSchema, ({ one }) => ({
    user: one(userSchema, {
        fields: [userFilmRatingSchema.userId],
        references: [userSchema.id]
    }),
    film: one(filmSchema, {
        fields: [userFilmRatingSchema.filmId],
        references: [filmSchema.id]
    })
}))