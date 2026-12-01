import Image from "next/image";
import Link from "next/link";
import styles from "./AuthShowcase.module.scss";

const POSTER_TOP =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBrPofU2QTvbo4IvQQK0lY-tXAoaWbeQcexvYIYeQ8fCCRaaO08VJIzeFgcud2jwW0RH-otP0VteMM-Wc987yMCAOiA4JZrdLyPloaaQZo1-o0OovMNbawr0Jg1SQAnbODohmLYs2vYG8QqdbD77izSy-bJI4cU3vtKwfyhCTbouErmHfXP_BOXiA2g-H6LOdOML2w99WYMAe5DfEtfpbq_F-eNwgE_ZeIXC-ifGfRS";

const POSTER_RIGHT =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBUkFHoHwnCnYDmbWEgAFtUOaokHk_Y_NohdQXolJXgULNdP-rfUIX4leJdNfFLwW36d9I9I9BE1YpCgdwA9jtjGDlPhGS9jZwG_iRhEq-ehsCw_mJYYV8LUXSgoSXe40q8YmSWi0l7kYpUdFaClNqz8Ha1OUYCVT4YvYip6cguENRoVzgWiRKTxHBg6AJIMyvh9LpgkSfeyMuh6G-aWLUxm8B8x5FHLIL_RQefuNhn";

const POSTER_BOTTOM =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDzCB7FXpWGUzlVJMITS5mIwGIsNi2uU6vtQbUFINoyJmNhOVW5w4lUcjnpkZhkSnN1ON6tmv36SKGw-SDG9o8bS19ZyC78diqFB1B_Ntcx-ltdpElLzVB-ZqNno125lDl4Lzta9zvuTqqHgjm2hRpFLxRJ-WM0u2Ba4VASr63e0_jPGGthOEV1ZKx3wu81t18fNgg8NherwnKaH9eHW1weaKadNdOKj5-dvTB38beA";

export function AuthShowcase() {
    return (
        <aside className={styles.showcase}>
            <div className={styles.glowWarm} />
            <div className={styles.glowViolet} />

            <div className={styles.posters} aria-hidden="true">
                <div className={`${styles.posterFrame} ${styles.posterTop}`}>
                    <Image
                        src={POSTER_TOP}
                        alt=""
                        fill
                        sizes="180px"
                        className={styles.posterImage}
                    />
                </div>
                <div className={`${styles.posterFrame} ${styles.posterRight}`}>
                    <Image
                        src={POSTER_RIGHT}
                        alt=""
                        fill
                        sizes="210px"
                        className={styles.posterImageContrast}
                    />
                </div>
                <div className={`${styles.posterFrame} ${styles.posterBottom}`}>
                    <Image
                        src={POSTER_BOTTOM}
                        alt=""
                        fill
                        sizes="190px"
                        className={styles.posterImage}
                    />
                </div>
            </div>

            <div className={styles.topBar}>
                <Link href="/films" className={styles.brand}>
                    <span className={styles.brandIcon}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                            <path d="M7 4V20M17 4V20M3 9H7M3 15H7M17 9H21M17 15H21" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                    </span>
                    <span className={styles.brandName}>
                        KinoAtlas<span className={styles.brandDot} />
                    </span>
                </Link>
            </div>

            <div className={styles.graphArea} aria-hidden="true">
                <div className={styles.graphCanvas}>
                    <svg className={styles.graphLines} viewBox="0 0 460 300" fill="none">
                        <line x1="128" y1="150" x2="320" y2="76" stroke="rgba(159, 142, 122, 0.35)" strokeWidth="1.2" strokeDasharray="3 4" />
                        <line x1="128" y1="150" x2="310" y2="224" stroke="rgba(159, 142, 122, 0.35)" strokeWidth="1.2" strokeDasharray="3 4" />
                        <line x1="320" y1="76" x2="310" y2="224" stroke="rgba(159, 142, 122, 0.18)" strokeWidth="1" strokeDasharray="2 4" />
                        <line x1="128" y1="150" x2="72" y2="54" stroke="rgba(245, 166, 35, 0.35)" strokeWidth="1" />
                        <circle cx="224" cy="113" r="2.5" fill="var(--color-primary-container)" />
                    </svg>

                    <div className={styles.anchorNode}>
                        <span className={styles.anchorDot} />
                        <span>Oppenheimer (Nolan)</span>
                    </div>

                    <div className={styles.pivotNode}>
                        <div className={styles.pivotCircle}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M3 10H21M8 5L10 10M14 5L16 10" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                        </div>
                        <div className={styles.pivotName}>Denis Villeneuve</div>
                        <span className={styles.pivotMeta}>DIRECTOR · 12 LOGS</span>
                    </div>

                    <div className={`${styles.filmNode} ${styles.filmNodeTop}`}>
                        <div className={styles.filmPill}>
                            <span className={styles.dotAmber} />
                            <span className={styles.filmTitle}>Blade Runner 2049</span>
                            <span className={styles.filmYear}>2017</span>
                        </div>
                        <span className={styles.filmMeta}>Cinematography · Deakins</span>
                    </div>

                    <div className={`${styles.filmNode} ${styles.filmNodeBottom}`}>
                        <div className={styles.filmPill}>
                            <span className={styles.dotViolet} />
                            <span className={styles.filmTitle}>Dune: Part Two</span>
                            <span className={styles.filmYear}>2024</span>
                        </div>
                        <span className={styles.filmMeta}>Format · IMAX 70mm</span>
                    </div>
                </div>
            </div>

            <div className={styles.quoteBlock}>
                <blockquote className={styles.quote}>
                    “Map every film you watch. Discover the hidden telemetry in your taste.”
                </blockquote>
                <div className={styles.quoteFooter}>
                    <span>— KINOATLAS CURATORIAL ENGINE</span>
                    <span className={styles.quoteSlash}>/</span>
                    <span className={styles.quoteAccent}>NODAL INDEX</span>
                </div>
            </div>
        </aside>
    );
}