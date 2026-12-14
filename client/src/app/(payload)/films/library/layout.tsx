import {LibraryHeader} from "@/widgets/library-header/ui/LibraryHeader/LibraryHeader";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter/FilmFilter";
import {Collections} from "@/widgets/collections/ui/Collections";

interface Props{
    children: React.ReactNode
}

export default function LibraryLayout({children}: Props){
    return (
        <>
            <LibraryHeader/>
            <FilmFilter noColor/>
            <Collections/>
            {children}
        </>
    )
}