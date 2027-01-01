import styles from "./FilmEmptyState.module.scss";

interface Props {
    search?: string;
}

export function FilmEmptyState({ search }: Props) {
    return (
        <section
            className={styles.empty}
            role="status"
            aria-live="polite"
            aria-label="Empty search results"
        >
            <div className={styles.inner}>
                <svg
                    className={styles.graphic}
                    viewBox="0 0 160 112"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                >
                    <rect
                        x="24"
                        y="20"
                        width="96"
                        height="64"
                        rx="4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeOpacity="0.45"
                    />
                    <line
                        x1="34"
                        y1="20"
                        x2="34"
                        y2="84"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeOpacity="0.25"
                    />
                    <line
                        x1="110"
                        y1="20"
                        x2="110"
                        y2="84"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeOpacity="0.25"
                    />
                    <line
                        x1="46"
                        y1="52"
                        x2="98"
                        y2="52"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeOpacity="0.25"
                    />
                    <circle
                        cx="116"
                        cy="74"
                        r="16"
                        fill="var(--color-background)"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <circle
                        cx="116"
                        cy="74"
                        r="7"
                        stroke="var(--color-primary-container)"
                        strokeWidth="1.5"
                        strokeOpacity="0.8"
                    />
                    <line
                        x1="127.5"
                        y1="85.5"
                        x2="137"
                        y2="95"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                    />
                </svg>

                <div className={styles.copy}>
                    <h3 className={styles.title}>No results found</h3>
                    <p className={styles.subtitle}>
                        {search
                            ? "Try different keywords or remove active filters"
                            : "Try adjusting or removing active filters"}
                    </p>
                </div>
            </div>
        </section>
    );
}
