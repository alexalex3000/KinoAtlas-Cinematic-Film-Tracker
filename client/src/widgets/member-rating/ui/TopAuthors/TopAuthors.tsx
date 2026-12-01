import Link from "next/link";
import {Star } from "lucide-react";
import styles from "../styles.module.scss";
import {mockAuthors} from "@/entities/author/model/mock";
import Image from "next/image";

export function TopAuthors() {
    const sortedAuthors = [...mockAuthors]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

    return (
        <article className={styles.card}>
            <div className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>Auteurs</span>
                    <h2 className={styles.title}>Top Directors Ranked</h2>
                </div>

                <Link href="/directors" className={styles.viewAll}>
                    View All ({mockAuthors.length})
                </Link>
            </div>

            <div className={styles.list}>
                {sortedAuthors.map((author, index) => (
                    <Link
                        key={author.id}
                        href={`/directors/${author.id}`}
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
                                src={author.avatar}
                                alt={`${author.name} ${author.surname}`}
                                width={38}
                                height={38}
                                className={styles.avatar}
                            />

                            <div className={styles.info}>
                <span className={styles.name}>
                  {author.name} {author.surname}
                </span>
                                <span className={styles.meta}>
                  {author.films.length} logged titles
                </span>
                            </div>
                        </div>

                        <span className={styles.ratingPill}>
              <Star size={12} fill="currentColor" className={styles.starIcon} />
              <span>{author.rating.toFixed(1)}</span>
            </span>
                    </Link>
                ))}
            </div>
        </article>
    );
}