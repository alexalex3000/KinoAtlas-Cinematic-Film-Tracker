import { Film } from "@/entities/film/model/types";
import styles from "../styles.module.scss";
import FilmGridLayout from "@/entities/film/ui/FilmGridLayout/FilmGridLayout";

const POSTER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsbU9jbXtHuhyJIK8FLBq9KdxZc1sYD_WVwjSUk1zNIDFrTXFYE81B2P3cvSxWjU2BemjP_kh3k_x4D-sV7eMbyJL1_2pye4gtNR1XfuZk0XEf8Et415lWWT0s1glBJUA0Nf3hQ9ZtjnBHMwyuMohzJX3rXZ0yo8kyE5W_vqp6dNDJSs6o4BlkqxLJa8cPAheHE7Ofu8t8XE70zHP0k16gHadp27Mu4luxqiqO9bDl";

const MOCK_FILMS: Film[] = [
    {
        id: "blade-runner-2049",
        title: "Blade Runner 2049",
        author: "Denis Villeneuve",
        date: new Date("2017-10-06"),
        duration: 164,
        postUrl: POSTER_URL,
        rating: 9.0,
        camera: "Anamorphic",
        genre: "Sci-Fi",
    },
    {
        id: "dune-part-two",
        title: "Dune: Part Two",
        author: "Denis Villeneuve",
        date: new Date("2024-03-01"),
        duration: 166,
        postUrl: POSTER_URL,
        rating: 9.5,
        camera: "70mm IMAX",
        genre: "Sci-Fi",
    },
    {
        id: "oppenheimer",
        title: "Oppenheimer",
        author: "Christopher Nolan",
        date: new Date("2023-07-21"),
        duration: 180,
        postUrl: POSTER_URL,
        rating: 8.8,
        camera: "70mm IMAX",
        genre: "Biography",
    },
    {
        id: "past-lives",
        title: "Past Lives",
        author: "Celine Song",
        date: new Date("2023-06-02"),
        duration: 106,
        postUrl: POSTER_URL,
        rating: 8.5,
        camera: "35mm Film",
        genre: "Romance",
    },
    {
        id: "the-zone-of-interest",
        title: "The Zone of Interest",
        author: "Jonathan Glazer",
        date: new Date("2023-12-15"),
        duration: 105,
        postUrl: POSTER_URL,
        rating: 8.2,
        camera: "Digital 4K",
        genre: "Drama",
    },
];

export function WatchlistGrid() {
    return (
        <section className={styles.section}>
            <h2 className={styles.heading}>Watchlist Queue (38 Films)</h2>
            <FilmGridLayout films={MOCK_FILMS}/>
        </section>
    );
}