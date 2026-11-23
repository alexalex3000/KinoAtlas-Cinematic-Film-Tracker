import {TrendingFilm} from "@/widgets/trending-film/ui/TrendingFilm";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter/FilmFilter";
import {FilmGrid} from "@/entities/film/ui/FilmGrid/FilmGrid";

export default function FilmPage(){
    return (
        <>
            <TrendingFilm/>
            <FilmFilter/>
            <FilmGrid/>
        </>
    )
}