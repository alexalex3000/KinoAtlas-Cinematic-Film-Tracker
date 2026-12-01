import styles from "./Banner.module.scss";

interface Props {
    backdropUrl: string
}

export function Banner({backdropUrl}: Props) {
    return (
        <section className={styles.hero}>
            <div
                className={styles.backdrop}
                style={{ backgroundImage: `url('${backdropUrl}')` }}
            />
            <div className={styles.scrimVertical} />
            <div className={styles.scrimHorizontal} />
            <div className={styles.ambientGlow} />
        </section>
    );
}