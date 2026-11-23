"use client";

import styles from "./ChangeGenreButton.module.scss";

interface Props{
    label: string,
    action: () => Promise<void>
    active: boolean
}

export function ChangeGenreButton({ label, active, action }:Props) {
    return (
        <button
            type="button"
            onClick={() => action()}
            className={
                active
                    ? `${styles.genrePill} ${styles.genrePillActive}`
                    : styles.genrePill
            }
        >
            {label}
        </button>
    );
}