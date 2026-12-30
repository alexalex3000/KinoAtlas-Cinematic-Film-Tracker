import styles from "./FilmFilterSkeleton.module.scss";

interface Props {
    noColor?: boolean;
}

const GENRE_WIDTHS = [44, 60, 68, 62, 52, 84, 64, 102];

const DROPDOWN_SKELETONS = [
    { key: "decade", width: 116, hideOnMobile: true },
    { key: "min-rating", width: 124, hideOnMobile: true },
    { key: "sort", width: 114, hideOnMobile: false },
];

export function FilmFilterSkeleton({ noColor }: Props) {
    return (
        <section
            className={`${styles.bar} ${noColor ? styles.noColor : ""}`}
            aria-hidden="true"
        >
            <div className={styles.inner}>
                <div className={styles.genres}>
                    {GENRE_WIDTHS.map((width, index) => (
                        <span
                            key={index}
                            className={`${styles.shimmer} ${styles.genrePill}`}
                            style={{ width }}
                        />
                    ))}
                </div>

                <div className={styles.controls}>
                    <div className={styles.dropdowns}>
                        {DROPDOWN_SKELETONS.map((item) => (
                            <span
                                key={item.key}
                                className={`${styles.shimmer} ${styles.dropdownPill} ${
                                    item.hideOnMobile ? styles.hideOnMobile : ""
                                }`}
                                style={{ width: item.width }}
                            />
                        ))}
                    </div>

                    <div className={styles.rightGroup}>
                        <span className={`${styles.shimmer} ${styles.togglePill}`} />
                        <span className={`${styles.shimmer} ${styles.viewSwitcherPill}`} />
                        <span className={`${styles.shimmer} ${styles.mobileFilterPill}`} />
                    </div>
                </div>
            </div>
        </section>
    );
}
