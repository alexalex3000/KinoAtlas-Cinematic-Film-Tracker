"use client"

import styles from "./ChangeAvatar.module.scss";
import Image from "next/image";
import {ChangeEvent, useRef, useState} from "react";
import {clientFetch} from "@/shared/api/client-fetch";
import {AuthUser} from "@/entities/user/model/types";
import {useUserStore} from "@/entities/user/model/user-store";

interface Props{
    logoUrl: string | null,
    initials: string
}

export default function ChangeAvatar({logoUrl, initials}: Props){
    const fileInputRef = useRef<HTMLInputElement>(null);
    const setUser = useUserStore(state => state.setUser)

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const handleAvatarChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        e.target.value = "";
        if(!file) return

        const formData = new FormData()
        formData.append("avatar", file)

        setIsLoading(true)
        try {
            const result = await clientFetch<{user: AuthUser}>("/user/me/avatar", {
                method: "PATCH",
                body: formData
            })

            if(!result.success){
                console.error("Failed to update avatar:", result)
                return
            }

            setUser(result.data.user)
            //TODO добавить всплывающее сообщение
        } finally {
            setIsLoading(false)
        }
    };

    const handleRemoveAvatar = async () => {
        setIsLoading(true)
        try {
            const result = await clientFetch<{user: AuthUser}>("/user/me/avatar", {
                method: "DELETE",
            })

            if(!result.success){
                console.error("Failed to remove avatar:", result)
                return
            }

            setUser(result.data.user)
        } finally {
            setIsLoading(false)
        }
    };

    return (
        <div className={styles.avatarRow}>
            <div className={styles.avatarInfo}>
                <div className={styles.avatarPreview}>
                    {logoUrl ? (
                        <Image
                            src={logoUrl}
                            alt="Avatar preview"
                            fill
                            sizes="(min-width: 640px) 56px, 44px"
                            unoptimized={logoUrl.startsWith("blob:")}
                            className={styles.avatarImg}
                        />
                    ) : (
                        <span className={styles.avatarFallback}>{initials}</span>
                    )}
                </div>

                <div>
                    <div className={styles.avatarTitle}>Profile Avatar</div>
                    <div className={styles.avatarHint}>
                        JPG, PNG or WebP. Max 5MB.
                    </div>
                </div>
            </div>

            <div className={styles.avatarActions}>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleAvatarChange}
                    className={styles.hiddenFileInput}
                />
                <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => fileInputRef.current?.click()}
                    className={styles.changeAvatarBtn}
                >
                    Change Avatar
                </button>
                <button
                    type="button"
                    disabled={isLoading || !logoUrl}
                    onClick={handleRemoveAvatar}
                    className={styles.removeAvatarBtn}
                >
                    Remove
                </button>
            </div>
        </div>
    )
}