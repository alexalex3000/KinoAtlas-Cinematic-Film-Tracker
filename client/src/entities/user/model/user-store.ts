import {AuthUser, UserStats} from "@/entities/user/model/types";
import {create} from "zustand";


interface UserStore{
    user: AuthUser | null,
    setUser: (user: AuthUser | null) => void,
    changeUser: (user: Partial<AuthUser>) => void,
    userStats: UserStats | null,
    setUserStats: (userStats: UserStats | null) => void,
    changeUserStats: (userStats: Partial<UserStats>) => void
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

    userStats: null,
    setUserStats: (userStats) => set({userStats}),
    changeUserStats: (partialUserStats) =>
        set((prev) => {
            if (!prev.userStats) return prev;

            return {
                userStats: {
                    ...prev.userStats,
                    ...partialUserStats,
                },
            };
        }),
}))