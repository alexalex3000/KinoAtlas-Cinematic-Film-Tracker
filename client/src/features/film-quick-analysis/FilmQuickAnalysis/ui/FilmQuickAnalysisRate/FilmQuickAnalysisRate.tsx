"use client"

import styles from "./FilmQuickAnalysisRate.module.scss";
import {BadgeCheck} from "lucide-react";

const SCORE = 9;
const SEGMENTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function FilmQuickAnalysisRate(){
    return (
        <div className={styles.scoreSection}>
            <div className={styles.scoreHeader}>
                <span className={styles.sectionLabel}>Atlas Score Rating</span>
                <span className={styles.scoreDisplay}>
            {SCORE.toFixed(1)}
                    <span className={styles.scoreMax}> /10</span>
          </span>
            </div>

            <div className={styles.segments}>
                {SEGMENTS.map((val) => {
                    const className =
                        val === SCORE
                            ? `${styles.segment} ${styles.segmentCurrent}`
                            : val < SCORE
                                ? `${styles.segment} ${styles.segmentFilled}`
                                : styles.segment;

                    return (
                        <span key={val} aria-label={`Rate ${val}`} className={className} />
                    );
                })}
            </div>

            <div className={styles.scoreFooter}>
          <span className={styles.curatorLabel}>
            <BadgeCheck size={13} />
            <span>Curator Masterpiece</span>
          </span>
                <span className={styles.resonanceLabel}>High Resonance</span>
            </div>
        </div>
    )
}