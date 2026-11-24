import {FilmBackground} from "@/entities/film/ui/FilmBackground/FilmBackground";
import {FilmPosterCard} from "@/entities/film/ui/FilmPoster/FilmPoster";
import {FilmQuickAnalysis} from "@/entities/film/ui/FilmQuickAnalysis/FilmQuickAnalysis";

interface Props{
    params: Promise<{id: string}>
}

export default async function FilmPage({params}:Props){
    const {id} = await params

    return (
        <>
            <FilmBackground/>
        </>
    )
}