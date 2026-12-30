import {Suspense} from "react";
import {LibraryHeader} from "@/widgets/library-header/ui/LibraryHeader/LibraryHeader";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter/FilmFilter";
import {FilmFilterSkeleton} from "@/features/film-filter/ui/FilmFilterSkeleton/FilmFilterSkeleton";
import {Collections} from "@/widgets/collections/ui/Collections";

interface Props{
    children: React.ReactNode
}

export default function LibraryLayout({children}: Props){
    return (
        <>
            <LibraryHeader/>
            <Suspense fallback={<FilmFilterSkeleton noColor/>}>
                <FilmFilter noColor/>
            </Suspense>
            <Collections/>
            {children}
        </>
    )
}