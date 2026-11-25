"use client"

import styles from "./LibraryHeaderActions.module.scss"
import Link from "next/link";
import {usePathname} from "next/navigation";

const TABS = [
    { key: "watched", label: "Watched", count: 142 },
    { key: "watchlist", label: "Watchlist", count: 38 },
    { key: "favorites", label: "Favorites", count: 24 },
];

export default function LibraryHeaderActions(){
    const path = usePathname()

    const lastKey = path.split("/").at(-1)

    return (
        <div className={styles.tabs}>
            {TABS.map((tab, index) => {
                const isActive = tab.key === lastKey;
                return (
                    <Link
                        key={tab.key}
                        href={`/films/library/${tab.key}`}
                        className={
                            isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab
                        }
                    >
                        <span>{tab.label}</span>
                        <span
                            className={
                                isActive
                                    ? `${styles.tabCount} ${styles.tabCountActive}`
                                    : styles.tabCount
                            }
                        >
                {tab.count}
              </span>
                    </Link>
                );
            })}
        </div>
    )
}