"use client";

import {Camera, Globe, LogOut} from "lucide-react";
import styles from "./ProfileHero.module.scss";
import {useUserStore} from "@/entities/user/model/user-store";
import {useEffect} from "react";
import {clientFetch} from "@/shared/api/client-fetch";

const MOCK_USER = {
    name: "Jean-Luc",
    surname: "Godard",
    email: "curator@kinoatlas.film",
    country: "France",
    logoUrl: null as string | null,
    role: "user" as "user" | "admin",
    memberSince: "2026",
};

const MOCK_STATS = {
    watched: 142,
    favorites: 38,
    wanted: 24,
    collections: 6,
};

export function ProfileHero() {
    const user = useUserStore(state => state.user);
    const stats = useUserStore(state => state.userStats);

    if(!user || !stats){
        return null
    }


    const fullName = [user.name, user.surname].filter(Boolean).join(" ");
    const initials =
        `${user.name?.[0] ?? ""}${user.surname?.[0] ?? ""}`.toUpperCase() || "KA";
    const roleLabel = user.role === "admin" ? "Admin" : "Curator";

    const statItems = [
        {label: "Watched", value: stats.watched},
        {label: "Favorites", value: stats.favorite},
        {label: "Watchlist", value: stats.wanted},
        {label: "Collections", value: stats.collections},
    ];

    const handleSignOut = () => {
    };

    const handleEditAvatar = () => {
        document.getElementById("profile")?.scrollIntoView({behavior: "smooth"});
    };

    return (
        <section className={styles.hero}>

            <div className={styles.card}>
                <div className={styles.top}>
                    <div className={styles.identity}>
                        <div className={styles.avatarWrap}>
                            {user.logoUrl ? (
                                <img
                                    src={user.logoUrl}
                                    alt={fullName}
                                    className={styles.avatarImg}
                                />
                            ) : (
                                <div className={styles.avatarFallback} aria-hidden="true">
                                    {initials}
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={handleEditAvatar}
                                aria-label="Update avatar"
                                title="Update avatar"
                                className={styles.cameraBtn}
                            >
                                <Camera size={14} strokeWidth={1.8}/>
                            </button>
                        </div>

                        <div className={styles.info}>
                            <div className={styles.nameRow}>
                                <h1 className={styles.name}>{fullName}</h1>
                                <span className={styles.roleBadge}>{roleLabel}</span>
                            </div>

                            <p className={styles.email}>{user.email}</p>

                            <div className={styles.metaRow}>
                                {user.country && (
                                    <span className={styles.countryPill}>
                    <Globe size={13} className={styles.countryIcon}/>
                    <span>{user.country}</span>
                  </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleSignOut}
                        className={styles.signOutBtn}
                    >
                        <LogOut size={15} strokeWidth={1.8} className={styles.signOutIcon}/>
                        <span>Sign Out</span>
                    </button>
                </div>

                <div className={styles.statsStrip}>
                    {statItems.map((item) => (
                        <div key={item.label} className={styles.statItem}>
                            <span className={styles.statLabel}>{item.label}</span>
                            <span className={styles.statValue}>{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}