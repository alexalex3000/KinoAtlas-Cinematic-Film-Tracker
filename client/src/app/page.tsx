import {Header} from "@/widgets/header/ui/Header";
import {TrendingFilm} from "@/widgets/trending-film/ui/TrendingFilm";
import {FilmFilter} from "@/features/film-filter/ui/FilmFilter";

export default function Home() {
  return (
      <>
        <Header/>
        <TrendingFilm/>
          <FilmFilter/>
      </>
  );
}
