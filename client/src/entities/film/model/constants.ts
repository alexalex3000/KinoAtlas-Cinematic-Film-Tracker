import {Film} from "@/entities/film/model/types";

export const view = ["grid", "list"]
export type ViewType = "grid" | "list";

export const watch = ["true", "false"]

export const DROPDOWNS = [
    {
        key: "decade",
        label: "Decade",
        value: "2020s",
        options: ["All Years", "2020s", "2010s", "2000s", "1990s", "Classic"],
        hideOnMobile: true,
    },
    {
        key: "min-rating",
        label: "Min Rating",
        value: "7.5+",
        options: ["Any", "6.5", "7.0", "7.5", "8.0", "8.5"],
        accent: true,
        hideOnMobile: true,
    },
    {
        key: "sort",
        label: "Sort",
        value: "Trending",
        options: ["Trending", "Top Rated", "Newest", "Most Popular"],
    },
];

export const GENRES = [
    {
        key: "All",
    },
    {
        key: "Sci-Fi",
    },
    {
        key: "Thriller",
    },
    {
        key: "Drama",
    },
    {
        key: "Noir",
    },
    {
        key: "Animation",
    },
    {
        key: "Horror",
    },
    {
        key: "Documentary",
    },
];

const POSTER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsbU9jbXtHuhyJIK8FLBq9KdxZc1sYD_WVwjSUk1zNIDFrTXFYE81B2P3cvSxWjU2BemjP_kh3k_x4D-sV7eMbyJL1_2pye4gtNR1XfuZk0XEf8Et415lWWT0s1glBJUA0Nf3hQ9ZtjnBHMwyuMohzJX3rXZ0yo8kyE5W_vqp6dNDJSs6o4BlkqxLJa8cPAheHE7Ofu8t8XE70zHP0k16gHadp27Mu4luxqiqO9bDl";

export const MOCK_FILMS: Film[] = [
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
        actors: []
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
        actors: []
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
        actors: []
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
        actors: []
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
        actors: []
    },
];
