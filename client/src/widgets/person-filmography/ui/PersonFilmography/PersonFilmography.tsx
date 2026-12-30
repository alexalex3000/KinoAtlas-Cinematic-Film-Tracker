import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Film } from "@/entities/film/model/types";
import styles from "./PersonFilmography.module.scss";

export type FilmographyFilm = Pick<
    Film,
    "id" | "title" | "date" | "postUrl" | "rating" | "genre" | "camera"
>;

export interface PersonFilmographyProps {
    films: FilmographyFilm[];
    title?: string;
    graphHref?: string;
}

export function PersonFilmography({
                                      films,
                                      title = "Filmography",
                                      graphHref = "/atlas",
                                  }: PersonFilmographyProps) {
    const uniqueGenres = Array.from(new Set(films.map((film) => film.genre)));

    return (
        <section className={styles.panel}>
            <div className={styles.header}>
                <div className={styles.headingWrap}>
                    <div className={styles.titleRow}>
                        <h2 className={styles.title}>{title}</h2>
                        <span className={styles.countPill}>{films.length} titles</span>
                    </div>

                    {uniqueGenres.length > 0 && (
                        <div className={styles.genres}>
                            {uniqueGenres.map((genre) => (
                                <span key={genre} className={styles.genreTag}>
                  {genre}
                </span>
                            ))}
                        </div>
                    )}
                </div>

                <Link href={graphHref} className={styles.graphLink}>
                    <span>Open Full Graph</span>
                    <ArrowRight size={15} className={styles.arrowIcon} />
                </Link>
            </div>

            <div className={styles.grid}>
                {films.map((film) => (
                    <Link
                        key={film.id}
                        href={`/films/${film.id}`}
                        className={styles.card}
                    >
                        <div className={styles.posterWrap}>
                            <Image
                                src={film.postUrl}
                                alt={film.title}
                                fill
                                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
                                className={styles.poster}
                            />
                            <span className={styles.ratingBadge}>
                <Star size={11} fill="currentColor" />
                <span>{Number(film.rating).toFixed(1)}</span>
              </span>
                            {film.camera && (
                                <span className={styles.cameraBadge}>{film.camera}</span>
                            )}
                        </div>

                        <div className={styles.cardInfo}>
                            <span className={styles.cardTitle}>{film.title}</span>
                            <div className={styles.cardMetaRow}>
                                <span>{film.genre}</span>
                                <span>{film.date ? new Date(film.date).getFullYear() : "—"}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}