"use client";

import { SlidersHorizontal } from "lucide-react";
import styles from "./MobileFilterButton.module.scss";

interface Props{
    action: () => Promise<void>
}

export function MobileFilterButton({ action }:Props) {
    return (
        <button
            type="button"
            aria-label="More filters"
            onClick={() => action()}
            className={styles.mobileFilterBtn}
        >
            <SlidersHorizontal size={15} />
        </button>
    );
}