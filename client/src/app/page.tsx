import {Header} from "@/widgets/header/ui/Header";
import {TrendingFilm} from "@/widgets/trending-film/ui/TrendingFilm";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter";
import {FilmCard} from "@/entities/film/ui/FilmCard/FilmCard";
import {FilmGrid} from "@/entities/film/ui/FilmGrid/FilmGrid";

export default function Home() {
  return (
      <>
        <Header/>
        <TrendingFilm/>
          <FilmFilter/>
                <FilmGrid/>
      </>
  );
}
