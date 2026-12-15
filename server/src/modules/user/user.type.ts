import {Country} from "../../db/enums";

import { z } from "zod";
import { countryEnum, userRoleEnum } from "../../db/enums";

export const userValidate = z.object({
    id: z.string().uuid("Invalid user id"),
    name: z
        .string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(20, "Name must be at most 20 characters"),
    surname: z
        .string()
        .trim()
        .min(3, "Surname must be at least 3 characters")
        .max(20, "Surname must be at most 20 characters")
        .nullable(),
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Invalid email address")
        .max(255, "Email must be at most 255 characters"),
    logoUrl: z
        .string()
        .trim()
        .url("Invalid logo URL")
        .nullable(),
    country: z.enum(countryEnum.enumValues).nullable(),
    role: z.enum(userRoleEnum.enumValues),
}).partial();

export type User = Required<z.infer<typeof userValidate>>

export const avatarFileValidate = z.object(
    {
        originalname: z.string().min(1, "Filename is required"),
        mimetype: z.enum(["image/jpeg", "image/png", "image/webp"], {
            error: "Only JPEG, PNG, and WEBP images are allowed",
        }),
        size: z
            .number()
            .min(1, "Avatar file cannot be empty")
            .max(5 * 1024 * 1024, "Avatar file must be at most 5MB"),
        buffer: z.instanceof(Buffer),
    },
    {
        error: (issue) =>
            issue.input === undefined ? "Avatar file is required" : undefined,
    }
);