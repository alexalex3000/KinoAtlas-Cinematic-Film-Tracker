"use client"

import {AuthUser} from "@/entities/user/model/types";
import {useUserStore} from "@/entities/user/model/user-store";

interface Props{
    user: AuthUser | null,
    children: React.ReactNode
}

export function UserProvider({user, children}: Props){
    const setUser = useUserStore(state => state.setUser)

    setUser(user)

    return (
        <>
            {children}
        </>
    )
}