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
            </div>

            <FilmGridLayout/>
        </section>
    );
}