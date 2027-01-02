import styles from "./FIlmBackDropInfo.module.scss";
import { Star } from "lucide-react";
import {
    Country,
    FilmAuthorSummary,
    FilmCamera,
    FilmGenre,
} from "@/entities/film/model/types";

interface Props {
    title: string;
    tagline?: string | null;
    date: string | null;
    duration: number;
    genre: FilmGenre;
    country: Country;
    author: FilmAuthorSummary | null;
    rating: string;
    camera: FilmCamera | null;
}

function formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
}

export default function FIlmBackDropInfo({
    title,
    tagline,
    date,
    duration,
    genre,
    country,
    author,
    rating,
    camera,
}: Props) {
    const year = date ? new Date(date).getUTCFullYear() : null;
    const validYear = year && !Number.isNaN(year) ? year : null;
    const directorName = author
        ? `${author.name} ${author.surname}`.trim()
        : null;
    const numericRating = Number.parseFloat(rating);
    const formattedRating = Number.isNaN(numericRating)
        ? rating
        : numericRating.toFixed(1);

    return (
        <>
            <div className={styles.titleGroup}>
                <h1 className={styles.title}>{title}</h1>
                {tagline && <p className={styles.tagline}>{tagline}</p>}
            </div>

            <div className={styles.meta}>
                {validYear && (
                    <>
                        <span className={styles.metaNum}>{validYear}</span>
                        <span className={styles.dot} aria-hidden="true">·</span>
                    </>
                )}

                {duration > 0 && (
                    <>
                        <span className={styles.metaNum}>
                            {formatDuration(duration)}
                        </span>
                        <span className={styles.dot} aria-hidden="true">·</span>
                    </>
                )}

                <span>{genre}</span>
                <span className={styles.dot} aria-hidden="true">·</span>
                <span>{country}</span>

                {directorName && (
                    <>
                        <span className={styles.dot} aria-hidden="true">·</span>
                        <span className={styles.director}>
                            Dir. {directorName}
                        </span>
                    </>
                )}

                <span className={styles.dot} aria-hidden="true">·</span>
                <span className={styles.rating}>
                    <Star
                        size={13}
                        fill="currentColor"
                        className={styles.ratingStar}
                    />
                    <span className={styles.metaNum}>{formattedRating}</span>
                </span>

                {camera && (
                    <>
                        <span className={styles.dot} aria-hidden="true">·</span>
                        <span className={styles.formatTag}>{camera}</span>
                    </>
                )}
            </div>
        </>
    );
}
