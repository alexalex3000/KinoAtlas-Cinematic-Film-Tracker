"use client"

import styles from "./Button.module.scss";

interface Props{
    isActive: boolean,
    children: React.ReactNode,
    action: () => Promise<void>
}

export default function Button({isActive, children, action}: Props){
    return (
        <button
            type="button"
            className={`${styles.actionBtn} ${isActive ? styles.actionBtnActive : ""}`}
            onClick={action}
        >
            {children}
        </button>
    )
}