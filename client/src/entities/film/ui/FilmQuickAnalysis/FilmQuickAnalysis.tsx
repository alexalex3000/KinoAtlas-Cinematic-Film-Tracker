import {
    AlignLeft,
    BadgeCheck,
    CheckCircle2,
    Heart,
    ListPlus,
    MessageSquareText,
} from "lucide-react";
import styles from "./FilmQuickAnalysis.module.scss";

const GENRES = ["Sci-Fi", "Noir", "Thriller", "Drama"];
const SCORE = 9;
const SEGMENTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function FilmQuickAnalysis() {
    return (
        <div className={styles.card}>
            <div className={styles.topAccent} />

            <div className={styles.statusRow}>
        <span className={styles.watchedPill}>
          <CheckCircle2 size={15} />
          <span>Watched on Oct 14, 2024</span>
        </span>
            </div>

            <div className={styles.scoreSection}>
                <div className={styles.scoreHeader}>
                    <span className={styles.sectionLabel}>Atlas Score Rating</span>
                    <span className={styles.scoreDisplay}>
            {SCORE.toFixed(1)}
                        <span className={styles.scoreMax}> /10</span>
          </span>
                </div>

                <div className={styles.segments}>
                    {SEGMENTS.map((val) => {
                        const className =
                            val === SCORE
                                ? `${styles.segment} ${styles.segmentCurrent}`
                                : val < SCORE
                                    ? `${styles.segment} ${styles.segmentFilled}`
                                    : styles.segment;

                        return (
                            <span key={val} aria-label={`Rate ${val}`} className={className} />
                        );
                    })}
                </div>

                <div className={styles.scoreFooter}>
          <span className={styles.curatorLabel}>
            <BadgeCheck size={13} />
            <span>Curator Masterpiece</span>
          </span>
                    <span className={styles.resonanceLabel}>High Resonance</span>
                </div>
            </div>

            <div className={styles.actionRow}>
                <button type="button" className={styles.actionBtn}>
                    <ListPlus size={14} />
                </button>

                <button type="button" className={styles.actionBtn}>
                    <MessageSquareText size={14} />
                </button>

                <button
                    type="button"
                    className={`${styles.actionBtn} ${styles.actionBtnActive}`}
                >
                    <Heart size={14} fill="currentColor" />
                </button>
            </div>

            <div className={styles.genresWrap}>
                <span className={styles.sectionLabel}>Genres</span>
                <div className={styles.genreList}>
                    {GENRES.map((genre, index) => (
                        <span
                            key={genre}
                            className={
                                index === 0
                                    ? `${styles.genreChip} ${styles.genreChipAccent}`
                                    : styles.genreChip
                            }
                        >
              {genre}
            </span>
                    ))}
                </div>
            </div>

            <div className={styles.noteCard}>
                <div className={styles.noteHeader}>
          <span className={styles.noteTitle}>
            <AlignLeft size={13} />
            <span>Archived Logbook Note</span>
          </span>
                    <span className={styles.noteVisibility}>Private</span>
                </div>
                <p className={styles.noteText}>
                    “Rewatched in 4K HDR. Roger Deakins cinematography remains peerless.
                    The orange dust sequence in Las Vegas evokes supreme existential
                    stillness.”
                </p>
            </div>
        </div>
    );
}