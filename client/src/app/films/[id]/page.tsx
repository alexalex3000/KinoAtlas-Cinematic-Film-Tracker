import { FilmBackground } from "@/entities/film/ui/FilmBackground/FilmBackground";
import { FilmPoster } from "@/shared/ui/FilmPoster/FilmPoster";
import { FilmQuickAnalysis } from "@/features/film-quick-analysis/FilmQuickAnalysis/FilmQuickAnalysis";
import { FilmActors } from "@/widgets/film-actors/ui/FilmActors/FilmActors";
import { FilmConnections } from "@/widgets/film-connections/ui/FilmConnections/FilmConnections";
import { FilmDetail } from "@/shared/ui/FilmDetail/FilmDetail";
import styles from "./styles.module.scss";

interface Props {
    params: Promise<{ id: string }>;
}

export default async function FilmPage({ params }: Props) {
    const { id } = await params;

    return (
        <div className={styles.page}>
            <FilmBackground />
            <div className={styles.container}>
                <aside className={styles.leftCol}>
                    <FilmPoster />
                    <FilmQuickAnalysis />
                </aside>
                <div className={styles.rightCol}>
                    <FilmDetail />
                    <FilmActors />
                    <FilmConnections />
                </div>
            </div>
        </div>
    );
}