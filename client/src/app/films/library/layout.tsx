import {LibraryHeader} from "@/widgets/library-header/ui/LibraryHeader/LibraryHeader";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter/FilmFilter";

interface Props{
    children: React.ReactNode
}

export default function LibraryLayout({children}: Props){
    return (
        <>
            <LibraryHeader/>
            <FilmFilter noColor/>
            {children}
        </>
    )
}