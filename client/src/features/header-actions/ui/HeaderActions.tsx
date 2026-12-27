"use client"

import styles from "./HeaderActions.module.scss"
import {Plus, Search, SlidersHorizontal, User} from "lucide-react";
import Link from "next/link";

export default function HeaderActions(){
    return (
        <div className={styles.actions}>
            <button
                type="button"
                onClick={() => {}}
                className={styles.searchTablet}
            >
                <Search size={14} className={styles.searchIcon}/>
                <span>Search...</span>
                <kbd className={styles.kbd}>⌘</kbd>
            </button>

            <button
                type="button"
                onClick={() => {}}
                className={styles.logButton}
            >
                <Plus size={16}/>
                <span>Log Film</span>
            </button>

            <button
                type="button"
                onClick={() => {}}
                aria-label="Filters"
                className={styles.filterMobile}
            >
                <SlidersHorizontal size={20}/>
            </button>

            <Link href="/profile" aria-label="Profile" className={styles.avatar}>
                <User size={16}/>
            </Link>
        </div>
    )
}