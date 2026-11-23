import styles from "./FilmBackdrop.module.scss";

interface Props{
    url: string
}

export default function FilmBackdrop({url}: Props){
    return (
        <div className={styles.desktopBackdrop}>
            <div
                className={styles.desktopImage}
                style={{ backgroundImage: `url('${url}')` }}
            />
            <div className={styles.desktopVignetteRight} />
            <div className={styles.desktopVignetteTop} />
            <div className={styles.ambientGlow} />
        </div>
    )
}