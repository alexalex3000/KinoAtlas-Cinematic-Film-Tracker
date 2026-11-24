import styles from "./CollectionPoster.module.scss";

interface Props {
    posters: [string, string, string];
}

export function CollectionPoster({ posters }: Props) {
    return (
        <div className={styles.stack}>
            <img
                src={posters[0]}
                alt=""
                className={`${styles.poster} ${styles.left}`}
            />
            <img
                src={posters[1]}
                alt=""
                className={`${styles.poster} ${styles.center}`}
            />
            <img
                src={posters[2]}
                alt=""
                className={`${styles.poster} ${styles.right}`}
            />
        </div>
    );
}