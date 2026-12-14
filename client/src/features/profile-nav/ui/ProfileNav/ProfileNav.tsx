"use client";

import { useState } from "react";
import { AlertTriangle, Link2, Shield, User } from "lucide-react";
import styles from "./ProfileNav.module.scss";

export type ProfileSectionId =
    | "profile"
    | "connected-accounts"
    | "security"
    | "danger-zone";

interface NavItem {
    id: ProfileSectionId;
    label: string;
    icon: typeof User;
    danger?: boolean;
}

const NAV_ITEMS: NavItem[] = [
    { id: "profile", label: "Profile", icon: User },
    { id: "connected-accounts", label: "Connected Accounts", icon: Link2 },
    { id: "security", label: "Security", icon: Shield },
    { id: "danger-zone", label: "Danger Zone", icon: AlertTriangle, danger: true },
];

export function ProfileNav() {
    const [internalActive, setInternalActive] =
        useState<ProfileSectionId>("profile");

    const current = internalActive;

    const handleClick = (id: ProfileSectionId) => {
        setInternalActive(id)
        const target = document.getElementById(id);

        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <aside className={styles.aside}>
            <nav aria-label="Settings sections" className={styles.nav}>
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = current === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => handleClick(item.id)}
                            aria-current={isActive ? "page" : undefined}
                            className={[
                                styles.item,
                                item.danger ? styles.itemDanger : "",
                                isActive ? styles.itemActive : "",
                            ]
                                .filter(Boolean)
                                .join(" ")}
                        >
                            <Icon size={18} strokeWidth={1.75} className={styles.icon} />
                            <span className={styles.label}>{item.label}</span>
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}