"use client"

import styles from "./HeaderSearch.module.scss";
import {Plus, Search} from "lucide-react";

export default function HeaderSearch(){
    return (
        <div className={styles.searchDesktop}>
            <div className={styles.searchBox}>
                <Search size={16} className={styles.searchIcon}/>
                <input
                    type="text"
                    value={""}
                    onChange={(e) => {}}
                    onFocus={() => {}}
                    placeholder="Search movies, directors, actors..."
                    className={styles.searchInput}
                />
                <Plus className={styles.kbd}>⌘</Plus>
            </div>
        </div>
    )
}