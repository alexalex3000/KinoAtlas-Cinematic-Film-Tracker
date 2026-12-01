import Image from "next/image";
import { Star } from "lucide-react";
import styles from "./PersonPoster.module.scss";

export interface PersonPosterProps {
    avatar: string;
    fullName: string;
    professions?: string[];
    awardsCount?: number;
}

export function PersonPoster({
                                 avatar,
                                 fullName,
                                 professions = [],
                                 awardsCount,
                             }: PersonPosterProps) {
    return (
        <div className={styles.posterCard}>
            <Image
                src={avatar}
                alt={fullName}
                fill
                priority
                sizes="(max-width: 768px) 260px, (max-width: 1024px) 220px, 340px"
                className={styles.posterImg}
            />
            <div className={styles.posterScrim} />

            <div className={styles.posterBadges}>
                <div className={styles.professions}>
                    {professions.slice(0, 2).map((role, index) => (
                        <span
                            key={role}
                            className={
                                index === 0 ? styles.primaryBadge : styles.secondaryBadge
                            }
                        >
              {role}
            </span>
                    ))}
                </div>

                {typeof awardsCount === "number" && (
                    <span className={styles.awardsBadge}>
            <Star size={10} fill="currentColor" />
            <span>{awardsCount} AWARDS</span>
          </span>
                )}
            </div>
        </div>
    );
}