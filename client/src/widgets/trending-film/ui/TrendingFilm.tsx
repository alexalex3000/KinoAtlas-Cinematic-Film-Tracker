import { AlertCircle } from "lucide-react";
import styles from "./TrendingFilm.module.scss";
import FilmBackdrop from "@/shared/ui/film-backdrop/FilmBackdrop";
import FilmBackdropActions from "@/features/film-backdrop-actions/ui/FilmBackdropActions";
import FilmBackDropInfo from "@/shared/ui/film-backdrop-info/FIlmBackDropInfo";
import { filmServerApi } from "@/entities/film/api/film.server-api";
import { getApiErrorMessage } from "@/shared/api/api-response";

function formatDayLabel(): string {
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "2-digit",
        timeZone: "UTC",
    }).format(new Date());
}

export async function TrendingFilm() {
    const response = await filmServerApi.getDailyFilm();

    if (!response.success || !response.data?.film) {
        const errorMessage = !response.success
            ? getApiErrorMessage(response.error)
            : "No featured film is available right now.";

        return (
            <section
                aria-label="Film of the Day"
                className={styles.errorSection}
                role="alert"
            >
                <div className={styles.errorInner}>
                    <AlertCircle
                        size={20}
                        strokeWidth={1.75}
                        className={styles.errorIcon}
                        aria-hidden="true"
                    />
                    <div className={styles.errorCopy}>
                        <p className={styles.errorTitle}>
                            Could not load Film of the Day
                        </p>
                        <p className={styles.errorMessage}>{errorMessage}</p>
                    </div>
                </div>
            </section>
        );
    }

    const { film } = response.data;
    const dayLabel = formatDayLabel();

    return (
        <section aria-label="Film of the Day" className={styles.section}>
            <FilmBackdrop url={film.backdropUrl ?? film.postUrl} />

            <div className={styles.inner}>
                <div className={styles.row}>
                    <div className={styles.content}>
                        <FilmBackDropInfo
                            title={film.title}
                            tagline={film.tagline}
                            date={film.date}
                            duration={film.duration}
                            genre={film.genre}
                            country={film.country}
                            author={film.author}
                            rating={film.rating}
                            camera={film.camera}
                        />
                        <FilmBackdropActions filmId={film.id} />
                    </div>

                    <div className={styles.dayStamp}>
                        <span className={styles.dayLabel}>Film of the Day</span>
                        <span className={styles.dayMeta}>
                            {film.camera
                                ? `${dayLabel} · ${film.camera}`
                                : dayLabel}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
