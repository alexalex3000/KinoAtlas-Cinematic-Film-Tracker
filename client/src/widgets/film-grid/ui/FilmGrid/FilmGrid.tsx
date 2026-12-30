import {SlidersHorizontal} from "lucide-react";
import styles from "./FilmGrid.module.scss";
import FilmGridLayout from "@/entities/film/ui/FilmGridLayout/FilmGridLayout";
import {MOCK_FILMS} from "@/entities/film/model/constants";

export async function FilmGrid() {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <h2 className={styles.heading}>Curated Film Atlas</h2>
                    <span className={styles.countBadge}>
            {MOCK_FILMS.length} Works Displayed
          </span>
                </div>

                <div className={styles.filterStatus}>
                    <SlidersHorizontal size={13} />
                    <span>Filter applied: Minimum 7.5 rating · Recent Epoch</span>
                </div>
            </div>

            <FilmGridLayout films={MOCK_FILMS}/>
        </section>
    );
}