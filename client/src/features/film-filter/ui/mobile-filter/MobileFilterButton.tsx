"use client";

import { SlidersHorizontal } from "lucide-react";
import styles from "./MobileFilterButton.module.scss";

export function MobileFilterButton() {
    return (
        <button
            type="button"
            aria-label="More filters"
            onClick={() => {}}
            className={styles.mobileFilterBtn}
        >
            <SlidersHorizontal size={15} />
        </button>
    );
}