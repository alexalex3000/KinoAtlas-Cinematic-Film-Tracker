import styles from "./MiniStat.module.scss";

export interface MiniStatProps {
    title: string;
    value: string | number;
    unit: string;
    accent?: boolean;
    badge?: React.ReactNode;
    description: React.ReactNode;
    meta?: string;
    progress?: number;
}

export default function MiniStat({title, value, unit, accent = false, badge, description, meta, progress}: MiniStatProps) {
    return (
        <article className={styles.card}>
            <div className={styles.top}>
                <span className={styles.title}>{title}</span>
                {badge && <span className={styles.badge}>{badge}</span>}
            </div>

            <div className={styles.metric}>
                <span className={accent ? `${styles.value} ${styles.valueAccent}` : styles.value}>
                  {value}
                </span>
                <span className={styles.unit}>{unit}</span>
            </div>

            <div className={styles.footer}>
                <div className={styles.footerRow}>
                    <div className={styles.description}>{description}</div>
                    {meta && <span className={styles.meta}>{meta}</span>}
                </div>

                {typeof progress === "number" && (
                    <div className={styles.progressTrack}>
                        <div
                            className={styles.progressFill}
                            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                        />
                    </div>
                )}
            </div>
        </article>
    );
}