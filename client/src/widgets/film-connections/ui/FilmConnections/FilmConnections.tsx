import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Film } from "@/entities/film/model/types";
import styles from "./FilmConnections.module.scss";
import Image from "next/image";

type ConnectionFilm = Pick<
    Film,
    "id" | "title" | "date" | "postUrl" | "rating" | "genre"
>;

const POSTER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsbU9jbXtHuhyJIK8FLBq9KdxZc1sYD_WVwjSUk1zNIDFrTXFYE81B2P3cvSxWjU2BemjP_kh3k_x4D-sV7eMbyJL1_2pye4gtNR1XfuZk0XEf8Et415lWWT0s1glBJUA0Nf3hQ9ZtjnBHMwyuMohzJX3rXZ0yo8kyE5W_vqp6dNDJSs6o4BlkqxLJa8cPAheHE7Ofu8t8XE70zHP0k16gHadp27Mu4luxqiqO9bDl";

const REASONS = ["Dir. Denis Villeneuve", "DP. Roger Deakins", "Sci-Fi"];

const LINKED_FILMS: ConnectionFilm[] = [
    {
        id: "arrival",
        title: "Arrival",
        date: "2016-11-11T00:00:00.000Z",
        postUrl: POSTER_URL,
        rating: "9.0",
        genre: "Sci-Fi",
    },
    {
        id: "dune-part-two",
        title: "Dune: Part Two",
        date: "2024-03-01T00:00:00.000Z",
        postUrl: POSTER_URL,
        rating: "8.6",
        genre: "Sci-Fi",
    },
    {
        id: "sicario",
        title: "Sicario",
        date: "2015-09-18T00:00:00.000Z",
        postUrl: POSTER_URL,
        rating: "8.5",
        genre: "Thriller",
    },
    {
        id: "prisoners",
        title: "Prisoners",
        date: "2013-09-20T00:00:00.000Z",
        postUrl: POSTER_URL,
        rating: "8.8",
        genre: "Crime",
    },
];

export function FilmConnections() {
    return (
        <section className={styles.panel}>
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <div className={styles.headingWrap}>
                        <div className={styles.titleRow}>
                            <h2 className={styles.title}>Connected Films</h2>
                            <span className={styles.countPill}>
                {LINKED_FILMS.length} linked
              </span>
                        </div>
                        <div className={styles.reasons}>
                            {REASONS.map((reason) => (
                                <span key={reason} className={styles.reasonTag}>
                  {reason}
                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <Link href="/atlas" className={styles.graphLink}>
                    <span>Open Full Graph</span>
                    <ArrowRight size={15} className={styles.arrowIcon} />
                </Link>
            </div>

            <div className={styles.grid}>
                {LINKED_FILMS.map((film) => (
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
                        </div>
                        <div className={styles.cardInfo}>
              <span className={styles.cardTitle}>
                {film.title} ({film.date ? new Date(film.date).getFullYear() : "—"})
              </span>
                            <span className={styles.cardMeta}>{film.genre}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}