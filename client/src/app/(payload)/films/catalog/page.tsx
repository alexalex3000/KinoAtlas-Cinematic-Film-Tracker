import {TrendingFilm} from "@/widgets/trending-film/ui/TrendingFilm";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter/FilmFilter";
import {FilmFilterSkeleton} from "@/features/film-filter/ui/FilmFilterSkeleton/FilmFilterSkeleton";
import {FilmGrid} from "@/widgets/film-grid/ui/FilmGrid/FilmGrid";
import {FilmGridSkeleton} from "@/widgets/film-grid/ui/FilmGridSkeleton/FilmGridSkeleton";
import {Suspense} from "react";

export default function FilmPage(){
    return (
        <>
            <TrendingFilm/>
            <Suspense fallback={<FilmFilterSkeleton/>}>
                <FilmFilter/>
            </Suspense>
            <Suspense fallback={<FilmGridSkeleton/>}>
                <FilmGrid/>
            </Suspense>
        </>
    )
}