"use client";

import { LayoutGrid, List } from "lucide-react";
import styles from "./ViewSwitcher.module.scss";

interface Props{
    action: () => Promise<void>
}

export function ViewSwitcher({ action }:Props) {
    return (
        <div className={styles.viewSwitcher}>
            <button
                type="button"
                title="Poster Grid View"
                onClick={() => action()}
                className={`${styles.viewBtn} ${styles.viewBtnActive}`}
            >
                <LayoutGrid size={16} />
            </button>
            <button
                type="button"
                title="Linear List View"
                onClick={() => action()}
                className={styles.viewBtn}
            >
                <List size={16} />
            </button>
        </div>
    );
}