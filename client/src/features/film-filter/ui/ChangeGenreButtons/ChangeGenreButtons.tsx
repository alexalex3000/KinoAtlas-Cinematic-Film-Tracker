import styles from "./ChangeGenreButtons.module.scss";
import {ChangeGenreButton} from "@/shared/ui/buttons/change-genre/ChangeGenreButton";
import {GENRES} from "@/features/film-filter/model/constants";

export default function ChangeGenreButtons(){
    return (
        <div className={styles.genres}>
            {GENRES.map((genre) => (
                   <ChangeGenreButton
                       key={genre.key}
                       label={genre.key}
                   />
            ))}
        </div>
    )
}