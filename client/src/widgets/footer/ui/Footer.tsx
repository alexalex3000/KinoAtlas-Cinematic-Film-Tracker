import { ArrowUpRight } from "lucide-react";
import styles from "./Footer.module.scss";

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <span>KinoAtlas © 2026</span>

                <div className={styles.links}>
                    <a
                        href="https://www.themoviedb.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                    >
                        <span>Data by TMDB</span>
                        <ArrowUpRight size={13} />
                    </a>

                    <a
                        href="https://github.com/alexalex3000/KinoAtlas-Cinematic-Film-Tracker"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                    >
                        <span>GitHub</span>
                        <ArrowUpRight size={13} />
                    </a>
                </div>
            </div>
        </footer>
    );
}