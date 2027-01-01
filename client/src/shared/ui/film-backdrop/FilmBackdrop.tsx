import styles from "./FilmBackdrop.module.scss";

interface Props {
    url: string;
}

export default function FilmBackdrop({ url }: Props) {
    return (
        <div className={styles.backdrop} aria-hidden="true">
            <div
                className={styles.image}
                style={{ backgroundImage: `url('${url}')` }}
            />
            <div className={styles.scrimHorizontal} />
            <div className={styles.scrimVertical} />
        </div>
    );
}
