import { Actor } from "./types";
import { Film } from "@/entities/film/model/types";
import {MOCK_FILMS} from "@/entities/film/model/constants";

export const mockActors: Actor[] = [
    {
        id: "actor-1",
        name: "Леонардо",
        surname: "ДиКаприо",
        avatar: "https://example.com/images/actors/dicaprio.jpg",
        birthDate: new Date("1974-11-11"),
        birthPlace: "Лос-Анджелес, США",
        bio: "Американский актёр и продюсер, лауреат премии «Оскар».",
        professions: ["Актёр", "Продюсер"],
        rating: 9.2,
        starRating: 5,
        films: MOCK_FILMS
    },
    {
        id: "actor-2",
        name: "Киллиан",
        surname: "Мёрфи",
        avatar: "https://example.com/images/actors/murphy.jpg",
        birthDate: new Date("1976-05-25"),
        birthPlace: "Корк, Ирландия",
        bio: "Ирландский актёр театра и кино, лауреат премии «Оскар».",
        professions: ["Актёр", "Продюсер"],
        rating: 8.9,
        starRating: 5,
        films: MOCK_FILMS
    },
];