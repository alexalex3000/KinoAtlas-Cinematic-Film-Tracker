import {  Star } from "lucide-react";
import styles from "./TrendingFilm.module.scss";
import FilmBackdrop from "@/shared/ui/film-backdrop/FilmBackdrop";
import FIlmBackDropInfo from "@/shared/ui/film-backdrop-info/FIlmBackDropInfo";
import FilmBackdropActions from "@/features/film-backdrop-actions/ui/FilmBackdropActions";

const BACKDROP_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBe88NgxEnoWvv-W9MojPlC1iEQjTQ4TlZPRR4M5s-m9sxDQ8o6zQ51DIxUMvZikHqMaMssFKbcWaGM4Bl2fkLm5rMKP5GMBlM5GblzEXsMw8J4CeQZxclLcvNjfX5mFgufX0fhTbg2JmMZgAS0xs1Xn2TnbcjYr6fnqfEx7z3GjYYYs1VhbzL0h1oQAr8IZHCO7UFEXg9uqXJ3b4meC9NvTGipmFvNEbBm_iQWExPO";

export function TrendingFilm() {
    return (
        <section className={styles.section}>

            <FilmBackdrop url={BACKDROP_URL}/>
            <div className={styles.card}>
                <div
                    className={styles.mobileBackdrop}
                    style={{ backgroundImage: `url('${BACKDROP_URL}')` }}
                >
                    <div className={styles.mobileVignette} />
                    <div className={styles.mobileTopBar}>
                        <div className={styles.badge}>
                            <span className={styles.badgeDot} />
                            <span className={styles.badgeText}>
                Featured Discovery · Trending #1
              </span>
                        </div>
                        <span className={styles.mobileRatingPill}>
              <Star size={12} fill="currentColor" color="var(--color-primary)" />
              8.6
            </span>
                    </div>
                </div>

                <div className={styles.content}>
                    <div className={`${styles.badge} ${styles.badgeDesktopOnly}`}>
                        <span className={styles.badgeDot} />
                        <span className={styles.badgeText}>
              Featured Discovery · Trending #1
            </span>
                    </div>

                    <FIlmBackDropInfo/>

                    <FilmBackdropActions/>
                </div>
            </div>
        </section>
    );
}