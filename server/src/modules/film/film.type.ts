import { z } from "zod";
import { filmGenreEnum } from "../../db/enums";
import {personSchema} from "../person/person.schema";
import {filmSchema} from "./film.schema";

export const filmsQueryValidate = z.object({
    limit: z.coerce.number().int().min(1).max(100).catch(20),
    page_number: z.coerce.number().int().min(0).catch(0),
    genre: z
        .string()
        .optional()
        .transform((val) =>
            filmGenreEnum.enumValues.find((g) => g.toLowerCase() === val?.toLowerCase())
        ),
    decade: z
        .enum(["All Years", "2020s", "2010s", "2000s", "1990s", "Classic"])
        .catch("All Years"),
    min_rating: z.coerce.number().min(0).max(10).optional().catch(undefined),
    sort: z
        .enum(["Trending", "Top Rated", "Newest", "Most Popular"])
        .catch("Trending"),
    hide_watched: z
        .string()
        .optional()
        .transform((v) => v === "true"),
    search: z
        .string()
        .trim()
        .transform((v) => v.slice(0, 100) || undefined)
        .optional()
        .catch(undefined),
});

export type FilmsQuery = z.infer<typeof filmsQueryValidate>;

export type FilmAuthorSummary = Pick<
    typeof personSchema.$inferSelect,
    "id" | "name" | "surname"
>;

export type DailyFilm = typeof filmSchema.$inferSelect & {
    author: FilmAuthorSummary | null;
};