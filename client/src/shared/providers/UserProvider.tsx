"use client"

import {AuthUser, UserStats} from "@/entities/user/model/types";
import {useUserStore} from "@/entities/user/model/user-store";
import {useEffect} from "react";

interface Props{
    user: AuthUser | null,
    userStats: UserStats | null,
    children: React.ReactNode
}

export function UserProvider({user, userStats, children}: Props){
    const setUser = useUserStore(state => state.setUser)
    const setUserStats = useUserStore(state => state.setUserStats)

    useEffect(() => {
        setUser(user)
        setUserStats(userStats)
    }, [setUser, setUserStats, user, userStats]);

    return (
        <>
            {children}
        </>
    )
}