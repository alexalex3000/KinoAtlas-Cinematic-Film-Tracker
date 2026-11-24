import styles from "./LibraryHeader.module.scss";
import LibraryHeaderActions from "@/widgets/library-header/ui/LibraryHeaderActions/LibraryHeaderActions";

export function LibraryHeader() {
    return (
        <section className={styles.header}>
            <div className={styles.left}>
                <div className={styles.titleRow}>
                    <h1 className={styles.title}>My Library</h1>
                    <span className={styles.archiveBadge}>
            <span className={styles.archiveDot} />
            <span>180 Films Archived</span>
          </span>
                </div>
                <p className={styles.subtitle}>
                    Your personal watch history, ratings, and curated collections.
                </p>
            </div>

            <LibraryHeaderActions/>
        </section>
    );
}