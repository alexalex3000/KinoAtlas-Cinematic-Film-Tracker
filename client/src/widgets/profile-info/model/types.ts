import {AuthUser} from "@/entities/user/model/types";

export type ChangeUserType = Pick<AuthUser, "name" | "surname" | "country">