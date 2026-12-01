import { BadgeCheck, Film, Star, Users } from "lucide-react";
import styles from "./PersonDetail.module.scss";

export interface PersonCollaborator {
    name: string;
    role: string;
    sharedFilms: number;
}

export interface PersonDetailProps {
    name: string;
    surname: string;
    tagline?: string;
    awardBadge?: string;
    professions?: string[];
    birthDate: Date;
    birthPlace?: string;
    bio?: string;
    loggedFilmsCount: number;
    totalFilmsCount: number;
    rating: number;
    rank?: number;
    topCollaborator?: PersonCollaborator;
}

export function PersonDetail({name, surname, tagline, awardBadge, professions = [], birthDate, birthPlace, bio, loggedFilmsCount, totalFilmsCount, rating, rank, topCollaborator,}: PersonDetailProps) {
    const fullName = `${name} ${surname}`;
    const subtitle = tagline ?? professions.join(" · ");

    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.titleRow}>
                    <h1 className={styles.title}>{fullName}</h1>
                    <BadgeCheck size={22} className={styles.verifiedIcon} />
                    {awardBadge && <span className={styles.awardPill}>{awardBadge}</span>}
                </div>

                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>

            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <div className={styles.statTop}>
                        <span className={styles.statLabel}>Archived Library</span>
                        <Film size={14} className={styles.statIcon} />
                    </div>
                    <div className={styles.statValueRow}>
                        <span className={styles.statValue}>{loggedFilmsCount} Titles</span>
                    </div>
                    <span className={styles.statSub}>
            Out of {totalFilmsCount} cataloged in vault
          </span>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statTop}>
                        <span className={styles.statLabel}>Curator Telemetry</span>
                        <Star size={14} className={styles.statIcon} />
                    </div>
                    <div className={styles.statValueRow}>
                        <span className={styles.statValueAmber}>{rating.toFixed(1)}</span>
                        <span className={styles.statUnit}>Mean Score</span>
                    </div>
                    <span className={styles.statSub}>
            {rank ? `Ranked #${String(rank).padStart(2, "0")} in your archive` : "Personal mean score"}
          </span>
                </div>

                {topCollaborator && (
                    <div className={styles.statCard}>
                        <div className={styles.statTop}>
                            <span className={styles.statLabel}>Primary Dyad</span>
                            <Users size={14} className={styles.statIcon} />
                        </div>
                        <div className={styles.statValueRow}>
                            <span className={styles.statValue}>{topCollaborator.name}</span>
                            <span className={styles.statUnit}>{topCollaborator.role}</span>
                        </div>
                        <span className={styles.statSub}>
              {topCollaborator.sharedFilms} Shared features
            </span>
                    </div>
                )}
            </div>

            {bio && (
                <section className={styles.bioCard}>
                    <div className={styles.bioHeader}>
            <span className={styles.bioLabel}>
              <span className={styles.bioDot} />
              <span>Archival Dossier &amp; Biography</span>
            </span>
                        <span className={styles.bioMeta}>
              {birthDate.getFullYear()}
                            {birthPlace ? ` · ${birthPlace}` : ""}
            </span>
                    </div>

                    <p className={styles.bioText}>{bio}</p>

                    {professions.length > 0 && (
                        <div className={styles.professionsRow}>
                            {professions.map((role) => (
                                <span key={role} className={styles.professionTag}>
                  {role}
                </span>
                            ))}
                        </div>
                    )}
                </section>
            )}
        </div>
    );
}