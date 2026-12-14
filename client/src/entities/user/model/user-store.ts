import {AuthUser} from "@/entities/user/model/types";
import {create} from "zustand";


interface UserStore{
    user: AuthUser | null,
    setUser: (user: AuthUser | null) => void
    changeUser: (user: Partial<AuthUser>) => void
}

export const useUserStore = create<UserStore>((set) => ({
    user: null,

    setUser: (user) => set({user}),
    changeUser: (partialUser) =>
        set((prev) => {
            if (!prev.user) return prev;

            return {
                user: {
                    ...prev.user,
                    ...partialUser,
                },
            };
        }),
}))