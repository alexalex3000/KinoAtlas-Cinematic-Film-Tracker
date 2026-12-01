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
                    <FilmDetail
                        genres={["Noir", "Sci-Fi"]}
                        studio={["A24", "Warner Bros", "Alcon"]}
                        title="Blade Runner 2049"
                        date={new Date("2017-10-06")}
                        duration={164}
                        ageRating="R"
                        director="Denis Villeneuve"
                        cinematographer="Roger Deakins"
                        atlasRating={8.9}
                        atlasLogsCount={3400}
                        tmdbRating={8.0}
                        tmdbVotesCount={16200}
                        awards="2 Oscars (Cinematography, Visual Effects)"
                        synopsis="Thirty years after the events of the original film, Officer K, a new blade runner for the Los Angeles Police Department, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. His discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for three decades."
                        production={["Alcon Entertainment", "Columbia Pictures"]}
                        budget={150000000}
                        boxOffice={267500000}
                    />                    <FilmActors />
                    <FilmConnections />
                </div>
            </div>
        </div>
    );
}