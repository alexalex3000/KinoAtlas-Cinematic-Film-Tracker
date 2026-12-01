import { Star, Trophy } from "lucide-react";
import { FilmGenre } from "@/entities/film/model/types";
import styles from "./FilmDetail.module.scss";

export type AgeRating = "G" | "PG" | "PG-13" | "R" | "NC-17";

export interface FilmDetailProps {
    genres: FilmGenre[];
    studio: string[];
    title: string;
    date: Date;
    duration: number;
    ageRating: AgeRating;
    director: string;
    cinematographer?: string;
    atlasRating: number;
    atlasLogsCount: number;
    tmdbRating: number;
    tmdbVotesCount: number;
    awards?: string;
    synopsis: string;
    production: string[];
    budget?: number;
    boxOffice?: number;
}

function formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

function formatCount(count: number): string {
    if (count >= 1000) {
        return `${(count / 1000).toFixed(1)}k`;
    }
    return String(count);
}

function formatCurrency(amount: number): string {
    return `$${amount.toLocaleString("en-US")}`;
}

export function FilmDetail({
                               genres,
                               studio,
                               title,
                               date,
                               duration,
                               ageRating,
                               director,
                               cinematographer,
                               atlasRating,
                               atlasLogsCount,
                               tmdbRating,
                               tmdbVotesCount,
                               awards,
                               synopsis,
                               production,
                               budget,
                               boxOffice,
                           }: FilmDetailProps) {
    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.eyebrowRow}>
                    <span className={styles.eyebrowPill}>{genres.join(" · ")}</span>
                    {studio.length > 0 && (
                        <span className={styles.studio}>{studio.join(" / ")}</span>
                    )}
                </div>

                <h1 className={styles.title}>{title}</h1>

                <div className={styles.metaLine}>
                    <span>{date.getFullYear()}</span>
                    <span className={styles.metaDot}>·</span>
                    <span>{formatDuration(duration)}</span>
                    <span className={styles.metaDot}>·</span>
                    <span className={styles.ageTag}>{ageRating}</span>
                    <span className={styles.metaDot}>·</span>
                    <span>Dir. {director}</span>
                    {cinematographer && (
                        <>
                            <span className={styles.metaDot}>·</span>
                            <span>DP: {cinematographer}</span>
                        </>
                    )}
                </div>

                <div className={styles.scoresRow}>
                    <div className={styles.atlasScoreCard}>
            <span className={styles.starCircle}>
              <Star size={13} fill="currentColor" />
            </span>
                        <div>
                            <div className={styles.scoreLabel}>KinoAtlas Core</div>
                            <div className={styles.scoreValue}>
                <span className={styles.scoreNum}>
                  {atlasRating.toFixed(1)}
                </span>
                                <span className={styles.scoreSub}>
                  /10 ({formatCount(atlasLogsCount)} logs)
                </span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.metricPill}>
                        <span className={styles.metricPrefix}>TMDB</span>
                        <span className={styles.metricVal}>{tmdbRating.toFixed(1)}</span>
                        <span className={styles.metricSub}>
              /10 ({formatCount(tmdbVotesCount)})
            </span>
                    </div>

                    {awards && (
                        <div className={styles.metricPill}>
                            <Trophy size={15} className={styles.trophyIcon} />
                            <span className={styles.metricText}>{awards}</span>
                        </div>
                    )}
                </div>
            </div>

            <section className={styles.premiseCard}>
                <div className={styles.premiseLabel}>
                    Archival Log &amp; Narrative Premise
                </div>
                <p className={styles.synopsis}>{synopsis}</p>
                <div className={styles.productionRow}>
                    {production.length > 0 && (
                        <span>
              Production:{" "}
                            <strong className={styles.productionValue}>
                {production.join(", ")}
              </strong>
            </span>
                    )}
                    {typeof budget === "number" && (
                        <span>
              Budget:{" "}
                            <strong className={styles.productionValue}>
                {formatCurrency(budget)}
              </strong>
            </span>
                    )}
                    {typeof boxOffice === "number" && (
                        <span>
              Box Office:{" "}
                            <strong className={styles.productionValue}>
                {formatCurrency(boxOffice)}
              </strong>
            </span>
                    )}
                </div>
            </section>
        </div>
    );
}