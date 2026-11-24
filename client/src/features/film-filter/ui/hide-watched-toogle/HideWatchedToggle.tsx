"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "./HideWatchedToggle.module.scss";

export function HideWatchedToggle() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const isHidden = searchParams.get("watch") === "true";

    const handleToggle = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("watch", isHidden ? "false" : "true");
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    };

    return (
        <label className={styles.toggleWrap}>
            <span className={styles.toggleText}>Hide Watched</span>
            <span className={styles.toggleSwitch}>
        <input
            type="checkbox"
            checked={isHidden}
            onChange={handleToggle}
            className={styles.toggleInput}
        />
        <span className={styles.toggleTrack} />
        <span className={styles.toggleThumb} />
      </span>
        </label>
    );
}