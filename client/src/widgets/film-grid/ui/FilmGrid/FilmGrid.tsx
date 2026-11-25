import {SlidersHorizontal} from "lucide-react";
import {Film} from "@/entities/film/model/types";
import styles from "./FilmGrid.module.scss";
import FilmGridLayout from "@/entities/film/ui/FilmGridLayout/FilmGridLayout";

const POSTER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsbU9jbXtHuhyJIK8FLBq9KdxZc1sYD_WVwjSUk1zNIDFrTXFYE81B2P3cvSxWjU2BemjP_kh3k_x4D-sV7eMbyJL1_2pye4gtNR1XfuZk0XEf8Et415lWWT0s1glBJUA0Nf3hQ9ZtjnBHMwyuMohzJX3rXZ0yo8kyE5W_vqp6dNDJSs6o4BlkqxLJa8cPAheHE7Ofu8t8XE70zHP0k16gHadp27Mu4luxqiqO9bDl";

export const MOCK_FILMS: Film[] = [
    {
        id: "oppenheimer",
        title: "Oppenheimer",
        author: "Christopher Nolan",
        date: new Date("2023-07-21"),
        duration: 180,
        postUrl: POSTER_URL,
        rating: 8.9,
        camera: "70mm IMAX",
        genre: "Biography",
        country: "United States",
    },
    {
        id: "blade-runner-2049",
        title: "Blade Runner 2049",
        author: "Denis Villeneuve",
        date: new Date("2017-10-06"),
        duration: 164,
        postUrl: POSTER_URL,
        rating: 8.0,
        camera: "Anamorphic",
        genre: "Sci-Fi",
        country: "United States",
    },
    {
        id: "poor-things",
        title: "Poor Things",
        author: "Yorgos Lanthimos",
        date: new Date("2023-12-08"),
        duration: 141,
        postUrl: POSTER_URL,
        rating: 7.9,
        camera: "35mm Film",
        genre: "Drama",
        country: "United Kingdom",
    },
    {
        id: "past-lives",
        title: "Past Lives",
        author: "Celine Song",
        date: new Date("2023-06-02"),
        duration: 106,
        postUrl: POSTER_URL,
        rating: 8.0,
        camera: "35mm Film",
        genre: "Romance",
        country: "South Korea",
    },
    {
        id: "the-zone-of-interest",
        title: "The Zone of Interest",
        author: "Jonathan Glazer",
        date: new Date("2023-12-15"),
        duration: 105,
        postUrl: POSTER_URL,
        rating: 7.8,
        camera: "Digital 4K",
        genre: "Drama",
        country: "United Kingdom",
    },
    {
        id: "anatomy-of-a-fall",
        title: "Anatomy of a Fall",
        author: "Justine Triet",
        date: new Date("2023-08-23"),
        duration: 151,
        postUrl: POSTER_URL,
        rating: 7.7,
        camera: "Digital 4K",
        genre: "Thriller",
        country: "France",
    },
    {
        id: "challengers",
        title: "Challengers",
        author: "Luca Guadagnino",
        date: new Date("2024-04-26"),
        duration: 131,
        postUrl: POSTER_URL,
        rating: 7.6,
        camera: "35mm Film",
        genre: "Drama",
        country: "Italy",
    },
    {
        id: "across-the-spider-verse",
        title: "Across the Spider-Verse",
        author: "Joaquim Dos Santos",
        date: new Date("2023-06-02"),
        duration: 140,
        postUrl: POSTER_URL,
        rating: 8.7,
        camera: "4K HDR ATMOS",
        genre: "Animation",
        country: "United States",
    },
    {
        id: "killers-of-the-flower-moon",
        title: "Killers of the Flower Moon",
        author: "Martin Scorsese",
        date: new Date("2023-10-20"),
        duration: 206,
        postUrl: POSTER_URL,
        rating: 7.7,
        camera: "35mm Film",
        genre: "Crime",
        country: "United States",
    },
    {
        id: "the-boy-and-the-heron",
        title: "The Boy and the Heron",
        author: "Hayao Miyazaki",
        date: new Date("2023-07-14"),
        duration: 124,
        postUrl: POSTER_URL,
        rating: 8.4,
        camera: "35mm Film",
        genre: "Animation",
        country: "Japan",
    },
];
export function FilmGrid() {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <h2 className={styles.heading}>Curated Film Atlas</h2>
                    <span className={styles.countBadge}>
            {MOCK_FILMS.length} Works Displayed
          </span>
                </div>

                <div className={styles.filterStatus}>
                    <SlidersHorizontal size={13} />
                    <span>Filter applied: Minimum 7.5 rating · Recent Epoch</span>
                </div>
            </div>

            <FilmGridLayout films={MOCK_FILMS}/>
        </section>
    );
}