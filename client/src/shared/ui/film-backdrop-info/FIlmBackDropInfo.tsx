import styles from "./FIlmBackDropInfo.module.scss";
import {Star} from "lucide-react";

export default function FIlmBackDropInfo(){
    return (
        <>
            <div className={styles.titleGroup}>
                <h1 className={styles.title}>Dune: Part Two</h1>
                <p className={styles.tagline}>
                    The cinematic reckoning on Arrakis.
                </p>
            </div>

            <div className={styles.meta}>
                <span className={styles.yearTag}>2024</span>
                <span className={styles.dot}>·</span>
                <span>2h 46m</span>
                <span className={styles.dot}>·</span>
                <span className={styles.genres}>Sci-Fi / Adventure</span>
                <span className={styles.dot}>·</span>
                <span>Dir. Denis Villeneuve</span>
                <span className={styles.dot}>·</span>
                <span className={styles.rating}>
              <Star size={14} fill="currentColor" />
              <span>8.6</span>
              <span className={styles.votes}>(124k votes)</span>
            </span>
                <span className={styles.dot}>·</span>
                <span className={styles.formatTag}>4K HDR ATMOS</span>
            </div>
        </>
    )
}