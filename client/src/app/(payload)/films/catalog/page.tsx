import {TrendingFilm} from "@/widgets/trending-film/ui/TrendingFilm";
import {TrendingFilmSkeleton} from "@/widgets/trending-film/ui/TrendingFilmSkeleton/TrendingFilmSkeleton";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter/FilmFilter";
import {FilmFilterSkeleton} from "@/features/film-filter/ui/FilmFilterSkeleton/FilmFilterSkeleton";
import {FilmGrid} from "@/widgets/film-grid/ui/FilmGrid/FilmGrid";
import {FilmGridSkeleton} from "@/widgets/film-grid/ui/FilmGridSkeleton/FilmGridSkeleton";
import {Suspense} from "react";

export default function FilmPage(){
    return (
        <>
            <Suspense fallback={<TrendingFilmSkeleton/>}>
                <TrendingFilm/>
            </Suspense>
            <Suspense fallback={<FilmFilterSkeleton/>}>
                <FilmFilter/>
            </Suspense>
            <Suspense fallback={<FilmGridSkeleton/>}>
                <FilmGrid/>
            </Suspense>
        </>
    )
}