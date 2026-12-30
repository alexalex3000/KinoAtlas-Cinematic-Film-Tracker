import styles from "./FilmGridSkeleton.module.scss";

interface Props {
    count?: number;
    showHeader?: boolean;
}

export function FilmGridSkeleton({ count = 6, showHeader = true }: Props) {
    return (
        <section
            className={showHeader ? styles.section : styles.gridOnly}
            aria-hidden="true"
        >
            {showHeader && (
                <div className={styles.header}>
                    <div className={styles.titleGroup}>
                        <span className={`${styles.shimmer} ${styles.heading}`} />
                        <span className={`${styles.shimmer} ${styles.countBadge}`} />
                    </div>
                    <span className={`${styles.shimmer} ${styles.filterStatus}`} />
                </div>
            )}

            <div className={styles.grid}>
                {Array.from({ length: count }).map((_, index) => (
                    <article key={index} className={styles.card}>
                        <div className={`${styles.shimmer} ${styles.poster}`} />

                        <div className={styles.info}>
                            <span className={`${styles.shimmer} ${styles.title}`} />
                            <span className={`${styles.shimmer} ${styles.director}`} />
                            <div className={styles.metaRow}>
                                <span className={`${styles.shimmer} ${styles.metaLeft}`} />
                                <span className={`${styles.shimmer} ${styles.metaRight}`} />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
