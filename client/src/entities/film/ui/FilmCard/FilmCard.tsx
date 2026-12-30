"use client"

import Link from "next/link";
import { Star } from "lucide-react";
import styles from "./FilmCard.module.scss";
import FilmCardActions from "@/entities/film/ui/FilmCardActions/FilmCardActions";
import { Film } from "@/entities/film/model/types";
import Image from "next/image";

interface Props {
    film: Film;
}

export function FilmCard({ film }: Props) {
    const formattedRating = Number(film.rating).toFixed(1);
    const authorName = film.author
        ? [film.author.name, film.author.surname].filter(Boolean).join(" ")
        : "Unknown";
    const releaseYear = film.date ? new Date(film.date).getFullYear() : "—";

    return (
        <article className={styles.card}>
            <div className={styles.posterWrap}>
                <Image
                    src={film.postUrl}
                    alt={film.title}
                    fill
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
}