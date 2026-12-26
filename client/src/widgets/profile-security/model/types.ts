import {z} from "zod";
import {registerValidate} from "@/widgets/signup-form/model/types";

export const changePasswordValidate = z.object({
    initialPassword: registerValidate.shape.password,
    password: registerValidate.shape.password,
    confirmPassword: registerValidate.shape.password
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});

export type ChangePassword = z.infer<typeof changePasswordValidate>


export interface FormErrors {
    server?: string;
    password?: string;
    initialPassword?: string,
    confirmPassword?: string
}

export interface StateType {
    success: boolean;
    error?: FormErrors;
}