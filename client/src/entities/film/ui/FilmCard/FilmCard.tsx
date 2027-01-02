"use client"

import { memo, useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import styles from "./FilmCard.module.scss";
import FilmCardActions from "@/entities/film/ui/FilmCardActions/FilmCardActions";
import { FilmListItem } from "@/entities/film/model/types";
import { ViewType } from "@/entities/film/model/constants";
import Image from "next/image";

interface Props {
    film: FilmListItem;
    view?: ViewType;
}

export const FilmCard = memo(function FilmCard({ film, view = "grid" }: Props) {
    const [hasHovered, setHasHovered] = useState(false);

    const formattedRating = Number(film.rating).toFixed(1);
    const authorName = film.author
        ? [film.author.name, film.author.surname].filter(Boolean).join(" ")
        : "Unknown";
    const releaseYear = film.date ? new Date(film.date).getFullYear() : "—";

    if (view === "list") {
        return (
            <Link href={`/films/catalog/${film.id}`} className={styles.listRow}>
                <div className={styles.listPosterWrap}>
                    <Image
                        src={film.postUrl}
                        alt={film.title}
                        fill
                        unoptimized
                        sizes="60px"
                        className={styles.listPosterImage}
                    />
                </div>

                <div className={styles.listMain}>
                    <h3 className={styles.listTitle}>{film.title}</h3>
                    <p className={styles.listDirector}>Dir. {authorName}</p>
                    <div className={styles.listMeta}>
                        <span>{releaseYear}</span>
                        <span className={styles.listDot} aria-hidden="true">·</span>
                        <span>{film.duration}m</span>
                        <span className={styles.listDot} aria-hidden="true">·</span>
                        <span className={styles.listGenre}>{film.genre}</span>
                    </div>
                </div>

                <div className={styles.listRight}>
                    {film.camera && (
                        <span className={styles.listFormat}>{film.camera}</span>
                    )}
                    <span className={styles.listRating}>
                        <Star size={13} fill="currentColor" className={styles.ratingStar} />
                        <span>{formattedRating}</span>
                    </span>
                </div>
            </Link>
        );
    }

    return (
        <article
            className={styles.card}
            onMouseEnter={() => {
                if (!hasHovered) setHasHovered(true);
            }}
        >
            <div className={styles.posterWrap}>
                <Image
                    src={film.postUrl}
                    alt={film.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
                    className={styles.posterImage}
                />
                <div className={styles.posterGradient} />

                <div className={styles.ratingBadge}>
                    <Star size={12} fill="currentColor" className={styles.ratingStar} />
                    <span>{formattedRating}</span>
                </div>

                {film.camera && (
                    <span className={styles.formatBadge}>{film.camera}</span>
                )}

                {hasHovered && (
                    <div className={styles.overlay}>
                        <div className={styles.overlayTop}>
                            <span className={styles.inspectLabel}>Active Inspect</span>
                            <span className={styles.overlayRating}>
                  <Star size={11} fill="currentColor" />
                  <span>{formattedRating}</span>
                </span>
                        </div>

                        <FilmCardActions />

                        <span className={styles.overlayMood}>{film.genre}</span>
                    </div>
                )}
            </div>

            <Link href={`/films/catalog/${film.id}`} className={styles.info}>
                <h3 className={styles.title}>{film.title}</h3>
                <p className={styles.director}>Dir. {authorName}</p>
                <div className={styles.metaRow}>
          <span>
            {releaseYear} · {film.duration}m
          </span>
                    <span className={styles.genre}>{film.genre}</span>
                </div>
            </Link>
        </article>
    );
});