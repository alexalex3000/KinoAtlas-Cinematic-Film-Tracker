import styles from "./FilmPoster.module.scss";
import Image from "next/image";

const POSTER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsbU9jbXtHuhyJIK8FLBq9KdxZc1sYD_WVwjSUk1zNIDFrTXFYE81B2P3cvSxWjU2BemjP_kh3k_x4D-sV7eMbyJL1_2pye4gtNR1XfuZk0XEf8Et415lWWT0s1glBJUA0Nf3hQ9ZtjnBHMwyuMohzJX3rXZ0yo8kyE5W_vqp6dNDJSs6o4BlkqxLJa8cPAheHE7Ofu8t8XE70zHP0k16gHadp27Mu4luxqiqO9bDl";

export function FilmPoster() {
    return (
        <div className={styles.posterCard}>
            <Image
                src={POSTER_URL}
                alt="Blade Runner 2049"
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
                className={styles.posterImg}
            />
            <div className={styles.posterScrim} />
            <div className={styles.posterBadges}>
                <span className={styles.posterTag}>35mm Anamorphic · Master</span>
                <span className={styles.posterDuration}>164 MIN</span>
            </div>
        </div>
    );
}