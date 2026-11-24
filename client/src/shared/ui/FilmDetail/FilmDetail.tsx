import {Star, Trophy} from "lucide-react";
import styles from "./FilmDetail.module.scss";

export function FilmDetail() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.eyebrowRow}>
          <span className={styles.eyebrowPill}>
            Neo-Noir · Sci-Fi Masterwork
          </span>
                    <span className={styles.studio}>A24 / Warner Bros / Alcon</span>
                </div>

                <h1 className={styles.title}>Blade Runner 2049</h1>

                <div className={styles.metaLine}>
                    <span>2017</span>
                    <span className={styles.metaDot}>·</span>
                    <span>2h 44m</span>
                    <span className={styles.metaDot}>·</span>
                    <span className={styles.ageTag}>R</span>
                    <span className={styles.metaDot}>·</span>
                    <span>Dir. Denis Villeneuve</span>
                    <span className={styles.metaDot}>·</span>
                    <span>DP: Roger Deakins</span>
                </div>

                <div className={styles.scoresRow}>
                    <div className={styles.atlasScoreCard}>
            <span className={styles.starCircle}>
              <Star size={13} fill="currentColor"/>
            </span>
                        <div>
                            <div className={styles.scoreLabel}>KinoAtlas Core</div>
                            <div className={styles.scoreValue}>
                                <span className={styles.scoreNum}>8.9</span>
                                <span className={styles.scoreSub}>/10 (3.4k logs)</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.metricPill}>
                        <span className={styles.metricPrefix}>TMDB</span>
                        <span className={styles.metricVal}>8.0</span>
                        <span className={styles.metricSub}>/10 (16.2k)</span>
                    </div>

                    <div className={styles.metricPill}>
                        <Trophy size={15} className={styles.trophyIcon}/>
                        <span className={styles.metricText}>
              2 Oscars (Cinematography, Visual Effects)
            </span>
                    </div>
                </div>
            </div>

            <section className={styles.premiseCard}>
                <div className={styles.premiseLabel}>
                    Archival Log &amp; Narrative Premise
                </div>
                <p className={styles.synopsis}>
                    Thirty years after the events of the original film, Officer K, a new
                    blade runner for the Los Angeles Police Department, unearths a
                    long-buried secret that has the potential to plunge what&apos;s left
                    of society into chaos. His discovery leads him on a quest to find Rick
                    Deckard, a former LAPD blade runner who has been missing for three
                    decades.
                </p>
                <div className={styles.productionRow}>
          <span>
            Production:{" "}
              <strong className={styles.productionValue}>
              Alcon Entertainment, Columbia Pictures
            </strong>
          </span>
                    <span>
            Budget:{" "}
                        <strong className={styles.productionValue}>$150,000,000</strong>
          </span>
                    <span>
            Box Office:{" "}
                        <strong className={styles.productionValue}>$267,500,000</strong>
          </span>
                </div>
            </section>
        </div>
    );
}