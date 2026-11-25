"use client";

import styles from "./BigButton.module.scss";

interface Props {
    children: React.ReactNode;
    action: () => Promise<void> | void;
}

export function BigButton({ children, action }: Props) {
    return (
        <button type="button" onClick={() => action()} className={styles.button}>
            {children}
        </button>
    );
}