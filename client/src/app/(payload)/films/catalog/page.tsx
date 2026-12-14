import {TrendingFilm} from "@/widgets/trending-film/ui/TrendingFilm";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter/FilmFilter";
import {FilmGrid} from "@/widgets/film-grid/ui/FilmGrid/FilmGrid";
import {Suspense} from "react";

export default function FilmPage(){
    return (
        <>
            <TrendingFilm/>
            <Suspense fallback={null}>
                <FilmFilter/>
            </Suspense>
            <FilmGrid/>
        </>
    )
}