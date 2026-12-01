import {Film} from "@/entities/film/model/types";
import styles from "./FilmGridLayout.module.scss"
import {FilmCard} from "@/entities/film/ui/FilmCard/FilmCard";

interface Props{
    films: Film[]
}

export default function FilmGridLayout({films}: Props){
    return (
        <div className={styles.grid}>
            {films.map((film) => (
                <FilmCard key={film.id} film={film} />
            ))}
        </div>
    )
}