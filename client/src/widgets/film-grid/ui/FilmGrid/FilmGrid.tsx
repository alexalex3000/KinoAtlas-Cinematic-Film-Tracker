import {SlidersHorizontal} from "lucide-react";
import styles from "./FilmGrid.module.scss";
import FilmGridLayout from "@/entities/film/ui/FilmGridLayout/FilmGridLayout";

export function FilmGrid() {

    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <h2 className={styles.heading}>Curated Film Atlas</h2>
                </div>

                <div className={styles.filterStatus}>
                    <SlidersHorizontal size={13} />
                    <span>Filter applied: Minimum 7.5 rating · Recent Epoch</span>
                </div>
            </div>

            <FilmGridLayout/>
        </section>
    );
}