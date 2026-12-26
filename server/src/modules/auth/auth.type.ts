import {z} from "zod";
import {countryEnum} from "../../db/enums";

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
    country: z.enum(countryEnum.enumValues),
});

export type RegisterType = z.infer<typeof registerValidate>;

export const loginValidate = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Invalid email address")
        .max(255, "Email must be at most 255 characters"),
    password: z
        .string()
        .min(1, "Password is required")
        .max(72, "Password must be at most 72 characters"),
});

export type LoginType = z.infer<typeof loginValidate>;

export interface TokenPayload{
    role: "user" | "admin",
    id: string
}

export const codeValidate = z.object({
    code: z.string().length(6)
})

export const changePasswordValidate = z.object({
    currentPassword: loginValidate.shape.password,
    newPassword: registerValidate.shape.password,
});

export type ChangePasswordType = z.infer<typeof changePasswordValidate>;