import styles from "../styles.module.scss";
import FilmGridLayout from "@/entities/film/ui/FilmGridLayout/FilmGridLayout";
import {MOCK_FILMS} from "@/entities/film/model/constants";


export function FavoritesGrid() {
    return (
        <section className={styles.section}>
            <h2 className={styles.heading}>Favorite Films (24 Films)</h2>
            <FilmGridLayout films={MOCK_FILMS}/>
        </section>
    );
}