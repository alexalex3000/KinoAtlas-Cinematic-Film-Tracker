"use client"

import styles from "./FilmCardActions.module.scss";
import { Bookmark, CheckCircle2, Star } from "lucide-react";

interface Props{
    id: string
}

export default function FilmCardActions(){
    return (
        <div className={styles.overlayActions}>
            <button type="button" className={styles.watchedBtn}>
                <CheckCircle2 size={14} />
                <span>Watched</span>
            </button>

            <button type="button" className={styles.watchlistBtn}>
                <Bookmark size={14} className={styles.watchlistIcon} />
                <span>+ Watchlist</span>
            </button>

            <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star}`}
                        className={
                            star <= 4
                                ? styles.starBtn
                                : `${styles.starBtn} ${styles.starBtnMuted}`
                        }
                    >
                        <Star
                            size={16}
                            fill={star <= 4 ? "currentColor" : "none"}
                        />
                    </button>
                ))}
            </div>
        </div>
    )
}