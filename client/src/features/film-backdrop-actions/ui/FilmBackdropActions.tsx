import { ArrowRight, BookmarkPlus, Check } from "lucide-react";
import styles from "./FilmBackdropActions.module.scss";

interface Props {
    filmId: string;
}

export default function FilmBackdropActions({ filmId }: Props) {
    return (
        <div className={styles.actions} data-film-id={filmId}>
            <button type="button" className={styles.primaryButton}>
                <Check size={16} strokeWidth={2.2} />
                <span>Mark Watched</span>
            </button>

            <button type="button" className={styles.secondaryButton}>
                <BookmarkPlus size={16} strokeWidth={1.9} />
                <span>Watchlist</span>
            </button>

            <button type="button" className={styles.ghostButton}>
                <span>Explore Connections</span>
                <ArrowRight
                    size={16}
                    strokeWidth={1.9}
                    className={styles.arrowIcon}
                />
            </button>
        </div>
    );
}
