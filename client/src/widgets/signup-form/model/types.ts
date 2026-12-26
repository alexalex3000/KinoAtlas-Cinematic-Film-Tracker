import {z} from "zod";
import { countryEnum, Country } from "@/entities/film/model/types";

export interface FormErrors {
    server?: string;
    name?: string;
    surname?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    country?: string;
    terms?: string;
}

export interface FormFields {
    name?: string;
    surname?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    country?: Country | "";
    terms?: boolean;
}

export interface StateType {
    success: boolean;
    error?: FormErrors;
}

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
        .max(72, "Password must be at most 72 characters")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/\d/, "Password must contain at least one number"),
    confirmPassword: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(72, "Password must be at most 72 characters")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/\d/, "Password must contain at least one number"),
    country: z.union([z.literal(""), countryEnum])
        .refine((val): boolean => val !== "", {
            message: "Please select your country",
        }),
    terms: z.boolean().refine(value => value === true, {
        message: "You must accept the terms and conditions to continue"
    })
})
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"]
    });

export type RegisterType = z.infer<typeof registerValidate> & {
    terms: boolean
};
