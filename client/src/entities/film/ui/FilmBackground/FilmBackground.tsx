import Link from "next/link";
import { Film } from "lucide-react";
import styles from "./FilmBackground.module.scss";

const BACKDROP_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCbjLk8fhFZomPHDGiTkFu_D5KmEIhOz6nT6jbIiUo4yQdH6Yt11wT4-h7tNJ9oRhvJLf5E2XpZuLFPUcE2xwZNuZ6Ey8od47B3cfq6mAfGYI4QNM8g7zdzsy1Co31_bNx4vHznm2Y1JYqjuilwhsK9vpZRbuhg-_UEQKvZoky1ju_2cTTk_mtL9S-YXXUPjtTJ4Deb05-AC4q6PkUgQXCMeXBlltZGFsdmeDxbcEms";

export function FilmBackground() {
    return (
        <section className={styles.hero}>
            <div
                className={styles.backdrop}
                style={{ backgroundImage: `url('${BACKDROP_URL}')` }}
            />
            <div className={styles.scrimVertical} />
            <div className={styles.scrimHorizontal} />
            <div className={styles.ambientGlow} />

        </section>
    );
}