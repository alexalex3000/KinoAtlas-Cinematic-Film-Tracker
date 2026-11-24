import {FilmBackground} from "@/entities/film/ui/FilmBackground/FilmBackground";
import {FilmPosterCard} from "@/shared/ui/FilmPoster/FilmPoster";
import {FilmQuickAnalysis} from "@/entities/film/ui/FilmQuickAnalysis/FilmQuickAnalysis";
import {FilmActors} from "@/widgets/film-actors/ui/FilmActors/FilmActors";
import {FilmConnections} from "@/widgets/film-connections/ui/FilmConnections/FilmConnections";

interface Props{
    params: Promise<{id: string}>
}

export default async function FilmPage({params}:Props){
    const {id} = await params

    return (
        <>
            <FilmBackground/>
            <FilmActors/>
            <FilmConnections/>
        </>
    )
}