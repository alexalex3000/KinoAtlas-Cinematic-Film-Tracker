import {
    AlignLeft,
    BadgeCheck,
    CheckCircle2
} from "lucide-react";
import styles from "./FilmQuickAnalysis.module.scss";
import FilmQuickAnalysisActions
    from "@/features/film-quick-analysis/FilmQuickAnalysis/ui/FilmQuickAnalysisActions/FilmQuickAnalysisActions";
import FilmQuickAnalysisRate
    from "@/features/film-quick-analysis/FilmQuickAnalysis/ui/FilmQuickAnalysisRate/FilmQuickAnalysisRate";

const GENRES = ["Sci-Fi", "Noir", "Thriller", "Drama"];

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

            <FilmQuickAnalysisRate/>

            <FilmQuickAnalysisActions/>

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