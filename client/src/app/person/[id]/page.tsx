import { Banner } from "@/shared/ui/Banner/Banner";
import { PersonFilmography } from "@/widgets/person-filmography/ui/PersonFilmography/PersonFilmography";
import { mockActors } from "@/entities/actor/model/mock";
import styles from "./styles.module.scss";
import {PersonPoster} from "@/entities/person/ui/PersonPoster/PersonPoster";
import {ExploreGraphButton} from "@/entities/person/ui/ExploreGraphButton/ExploreGraphButton";
import {PersonDetail} from "@/entities/person/ui/PersonDetail/PersonDetail";

const BANNER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCbjLk8fhFZomPHDGiTkFu_D5KmEIhOz6nT6jbIiUo4yQdH6Yt11wT4-h7tNJ9oRhvJLf5E2XpZuLFPUcE2xwZNuZ6Ey8od47B3cfq6mAfGYI4QNM8g7zdzsy1Co31_bNx4vHznm2Y1JYqjuilwhsK9vpZRbuhg-_UEQKvZoky1ju_2cTTk_mtL9S-YXXUPjtTJ4Deb05-AC4q6PkUgQXCMeXBlltZGFsdmeDxbcEms";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
    return mockActors.map((actor) => ({ id: actor.id }));
}

export default async function PersonPage({ params }: Props) {
    const { id } = await params;
    const person = mockActors.find((item) => item.id === id) ?? mockActors[0];
    const fullName = `${person.name} ${person.surname}`;

    return (
        <div className={styles.page}>
            <Banner backdropUrl={BANNER_URL} />

            <div className={styles.container}>
                <div className={styles.heroRow}>
                    <aside className={styles.leftCol}>
                        <PersonPoster
                            avatar={person.avatar}
                            fullName={fullName}
                            professions={person.professions}
                            awardsCount={48}
                        />
                        <ExploreGraphButton start="actor" end="film" />
                    </aside>

                    <div className={styles.rightCol}>
                        <PersonDetail
                            name={person.name}
                            surname={person.surname}
                            professions={person.professions}
                            birthDate={person.birthDate}
                            birthPlace={person.birthPlace}
                            bio={person.bio}
                            loggedFilmsCount={person.films.length}
                            totalFilmsCount={14}
                            rating={person.rating}
                            rank={3}
                            topCollaborator={{
                                name: "C. Nolan",
                                role: "Director",
                                sharedFilms: 5,
                            }}
                        />
                    </div>
                </div>

                <PersonFilmography
                    films={person.films}
                    title="Filmography"
                    graphHref="/atlas"
                />
            </div>
        </div>
    );
}