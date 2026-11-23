"use client";

import styles from "./HideWatchedToggle.module.scss";

interface Props{
    action: () => Promise<void>
}

export function HideWatchedToggle({ action }:Props) {
    return (
        <label className={styles.toggleWrap}>
            <span className={styles.toggleText}>Hide Watched</span>
            <span className={styles.toggleSwitch}>
        <input
            type="checkbox"
            onChange={() => action()}
            className={styles.toggleInput}
        />
        <span className={styles.toggleTrack} />
        <span className={styles.toggleThumb} />
      </span>
        </label>
    );
}