export type FilmCamera =
    | "70mm IMAX"
    | "35mm Film"
    | "Digital 4K"
    | "4K HDR ATMOS"
    | "Anamorphic";

export type FilmGenre =
    | "Sci-Fi"
    | "Thriller"
    | "Drama"
    | "Noir"
    | "Animation"
    | "Horror"
    | "Documentary"
    | "Biography"
    | "Crime"
    | "Romance";

export interface Film {
    id: string;
    title: string;
    author: string;
    date: Date;
    duration: number;
    postUrl: string;
    rating: number;
    camera: FilmCamera;
    genre: FilmGenre;
}