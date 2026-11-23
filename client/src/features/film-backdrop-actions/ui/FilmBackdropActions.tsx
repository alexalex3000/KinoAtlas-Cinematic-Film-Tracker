"use client"

import styles from "./FilmBackdropActions.module.scss";
import {ArrowRight, BookmarkPlus, Check, Info} from "lucide-react";
import Link from "next/link";

export default function FilmBackdropActions(){
    return (
        <div className={styles.actions}>
            <button type="button" className={styles.primaryButton}>
                <Check size={18} />
                <span>Mark Watched</span>
            </button>

            <button type="button" className={styles.secondaryButton}>
                <BookmarkPlus size={18} className={styles.secondaryIcon} />
                <span>+ Watchlist</span>
            </button>

            <Link
                href="/movies/dune-part-two"
                aria-label="More details"
                className={styles.infoButton}
            >
                <Info size={18} />
            </Link>

            <Link href="/atlas" className={styles.connectionsLink}>
                <span>Explore Connections (7 Linked Films)</span>
                <ArrowRight size={15} className={styles.arrowIcon} />
            </Link>
        </div>
    )
}