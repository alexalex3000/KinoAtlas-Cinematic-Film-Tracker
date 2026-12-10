import {z} from "zod";
import {countryEnum} from "@/entities/film/model/types";

export const registerValidate = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(20, "Name must be at most 20 characters"),
    surname: z
        .string()
        .trim()
        .min(3, "Surname must be at least 3 characters")
        .max(20, "Surname must be at most 20 characters"),
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Invalid email address")
        .max(255, "Email must be at most 255 characters"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(72, "Password must be at most 72 characters"),
    country: countryEnum,
});

export type RegisterType = z.infer<typeof registerValidate>;