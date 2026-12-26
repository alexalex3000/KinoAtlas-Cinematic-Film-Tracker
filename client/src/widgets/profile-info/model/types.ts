import { registerValidate } from "@/widgets/signup-form/model/types";
import { z } from "zod";

export const changeUserValidate = z.object({
    name: registerValidate.shape.name,
    surname: registerValidate.shape.surname,
    country: registerValidate.shape.country,
});

export type ChangeUserType = z.infer<typeof changeUserValidate>;
