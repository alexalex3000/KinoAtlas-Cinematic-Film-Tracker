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

const makeMockAuthor = (id: string, name: string, surname: string) => ({
    id,
    name,
    surname,
    avatar: null,
    birthDate: null,
    birthPlace: null,
    bio: null,
    professions: ["Directing"],
    rating: "8.0",
});

export const MOCK_FILMS: Film[] = [
    {
        id: "poor-things",
        title: "Poor Things",
        author: makeMockAuthor("author-1", "Yorgos", "Lanthimos"),
        date: "2023-12-08T00:00:00.000Z",
        duration: 141,
        postUrl: POSTER_URL,
        rating: "7.9",
        camera: "35mm Film",
        genre: "Drama",
        country: "United Kingdom",
        actors: []
    },
    {
        id: "past-lives",
        title: "Past Lives",
        author: makeMockAuthor("author-2", "Celine", "Song"),
        date: "2023-06-02T00:00:00.000Z",
        duration: 106,
        postUrl: POSTER_URL,
        rating: "8.0",
        camera: "35mm Film",
        genre: "Romance",
        country: "South Korea",
        actors: []
    },
    {
        id: "the-zone-of-interest",
        title: "The Zone of Interest",
        author: makeMockAuthor("author-3", "Jonathan", "Glazer"),
        date: "2023-12-15T00:00:00.000Z",
        duration: 105,
        postUrl: POSTER_URL,
        rating: "7.8",
        camera: "Digital 4K",
        genre: "Drama",
        country: "United Kingdom",
        actors: []
    },
    {
        id: "anatomy-of-a-fall",
        title: "Anatomy of a Fall",
        author: makeMockAuthor("author-4", "Justine", "Triet"),
        date: "2023-08-23T00:00:00.000Z",
        duration: 151,
        postUrl: POSTER_URL,
        rating: "7.7",
        camera: "Digital 4K",
        genre: "Thriller",
        country: "France",
        actors: []
    },
    {
        id: "challengers",
        title: "Challengers",
        author: makeMockAuthor("author-5", "Luca", "Guadagnino"),
        date: "2024-04-26T00:00:00.000Z",
        duration: 131,
        postUrl: POSTER_URL,
        rating: "7.6",
        camera: "35mm Film",
        genre: "Drama",
        country: "Italy",
        actors: []
    },
];
