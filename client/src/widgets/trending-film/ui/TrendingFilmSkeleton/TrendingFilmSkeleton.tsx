import styles from "./TrendingFilmSkeleton.module.scss";

export function TrendingFilmSkeleton() {
    return (
        <section className={styles.section} aria-hidden="true">
            <div className={styles.backdrop}>
                <div className={styles.backdropShimmer} />
                <div className={styles.scrimHorizontal} />
                <div className={styles.scrimVertical} />
            </div>

            <div className={styles.inner}>
                <div className={styles.row}>
                    <div className={styles.content}>
                        <div className={styles.titleGroup}>
                            <span className={`${styles.title} ${styles.shimmer}`} />
                            <span className={`${styles.tagline} ${styles.shimmer}`} />
                        </div>

                        <div className={styles.meta}>
                            <span className={`${styles.metaShort} ${styles.shimmer}`} />
                            <span className={`${styles.metaShort} ${styles.shimmer}`} />
                            <span className={`${styles.metaMed} ${styles.shimmer}`} />
                            <span className={`${styles.metaLong} ${styles.shimmer}`} />
                            <span className={`${styles.metaLong} ${styles.shimmer}`} />
                            <span className={`${styles.metaShort} ${styles.shimmer}`} />
                            <span className={`${styles.metaChip} ${styles.shimmer}`} />
                        </div>

                        <div className={styles.actions}>
                            <span className={`${styles.primaryButton} ${styles.shimmer}`} />
                            <span className={`${styles.secondaryButton} ${styles.shimmer}`} />
                            <span className={`${styles.ghostButton} ${styles.shimmer}`} />
                        </div>
                    </div>

                    <div className={styles.dayStamp}>
                        <span className={`${styles.dayLabel} ${styles.shimmer}`} />
                        <span className={`${styles.dayMeta} ${styles.shimmer}`} />
                    </div>
                </div>
            </div>
        </section>
    );
}
