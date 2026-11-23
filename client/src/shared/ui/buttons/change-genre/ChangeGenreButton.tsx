"use client";

import styles from "./ChangeGenreButton.module.scss";
import {usePathname, useSearchParams, useRouter} from "next/navigation";

interface Props{
    label: string,
}

export function ChangeGenreButton({ label }:Props) {
    const queryParams = useSearchParams()
    const path = usePathname()
    const route = useRouter()

    const isActive= queryParams.get("genre") === label.toLowerCase()

    const handleChangeParams = () => {
        const params = new URLSearchParams(queryParams.toString());
        params.set("genre", label.toLowerCase());
        route.replace(`${path}?${params.toString()}`, { scroll: false });
    }

    return (
        <button
            type="button"
            onClick={handleChangeParams}
            className={
                isActive
                    ? `${styles.genrePill} ${styles.genrePillActive}`
                    : styles.genrePill
            }
        >
            {label}
        </button>
    );
}