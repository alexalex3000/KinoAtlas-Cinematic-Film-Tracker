import Link from "next/link";
import {Star } from "lucide-react";
import styles from "../styles.module.scss";
import {mockActors} from "@/entities/actor/model/mock";
import Image from "next/image";

export function TopActors() {
    const sortedActors = [...mockActors]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

    return (
        <article className={styles.card}>
            <div className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>Ensemble</span>
                    <h2 className={styles.title}>Top Actors Ranked</h2>
                </div>

                <Link href="/actors" className={styles.viewAll}>
                    View All ({mockActors.length})
                </Link>
            </div>

            <div className={styles.list}>
                {sortedActors.map((actor, index) => (
                    <Link
                        key={actor.id}
                        href={`/actors/${actor.id}`}
                        className={styles.row}
                    >
                        <div className={styles.rowLeft}>
              <span
                  className={
                      index === 0
                          ? styles.rank
                          : `${styles.rank} ${styles.rankMuted}`
                  }
              >
                {String(index + 1).padStart(2, "0")}
              </span>

                            <Image
                                src={actor.avatar}
                                width={38}
                                height={38}
                                alt={`${actor.name} ${actor.surname}`}
                                className={styles.avatar}
                            />

                            <div className={styles.info}>
                <span className={styles.name}>
                  {actor.name} {actor.surname}
                </span>
                                <span className={styles.meta}>
                  {actor.films.length} logged titles
                </span>
                            </div>
                        </div>

                        <span className={styles.ratingPill}>
              <Star size={12} fill="currentColor" className={styles.starIcon} />
              <span>{actor.rating.toFixed(1)}</span>
            </span>
                    </Link>
                ))}
            </div>
        </article>
    );
}