import Image from "next/image";
import styles from "./CollectionPoster.module.scss";

interface Props {
    posters: [string, string, string];
}

export function CollectionPoster({ posters }: Props) {
    return (
        <div className={styles.stack}>
            <Image
                src={posters[0]}
                alt=""
                width={68}
                height={102}
                className={`${styles.poster} ${styles.left}`}
            />
            <Image
                src={posters[1]}
                alt=""
                width={68}
                height={102}
                className={`${styles.poster} ${styles.center}`}
            />
            <Image
                src={posters[2]}
                alt=""
                width={68}
                height={102}
                className={`${styles.poster} ${styles.right}`}
            />
        </div>
    );
}