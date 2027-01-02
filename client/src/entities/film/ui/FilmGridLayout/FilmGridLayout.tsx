"use client"

import styles from "./FilmGridLayout.module.scss"
import {FilmCard} from "@/entities/film/ui/FilmCard/FilmCard";
import {filmClientApi} from "@/entities/film/api/film-client.api";
import {keepPreviousData, useInfiniteQuery} from "@tanstack/react-query";
import {filmKey} from "@/entities/film/api/film.key";
import {useEffect, useMemo, useRef} from "react";
import {FilmGridSkeleton} from "@/widgets/film-grid/ui/FilmGridSkeleton/FilmGridSkeleton";
import {useSearchParams} from "next/navigation";
import {FilmDecade, FilmFilters, FilmSort} from "@/entities/film/model/types";
import {FilmEmptyState} from "@/entities/film/ui/FilmEmptyState/FilmEmptyState";
import {useFilmView} from "@/entities/film/model/use-film-view";

export default function FilmGridLayout(){
    const searchParams = useSearchParams()
    const [view] = useFilmView()

    const filters = useMemo<FilmFilters>(() => {
        const genre = searchParams.get("genre");
        const decade = searchParams.get("decade");
        const rawRating = searchParams.get("min-rating");
        const sort = searchParams.get("sort");
        const watch = searchParams.get("watch");
        const search = searchParams.get("search")?.trim().toLowerCase();

        const parsedRating = rawRating && rawRating !== "Any"
            ? Number.parseFloat(rawRating)
            : undefined;

        return {
            genre: genre && genre !== "all" ? (genre as FilmFilters["genre"]) : undefined,
            decade: (decade as FilmDecade) ?? undefined,
            min_rating: Number.isNaN(parsedRating) ? undefined : parsedRating,
            sort: (sort as FilmSort) ?? undefined,
            hide_watched: watch === "true",
            search: search ? search : undefined
        };
    }, [searchParams]);

    const {
        data,
        hasNextPage,
        fetchNextPage,
        isPending,
        isFetchingNextPage
    } = useInfiniteQuery({
        queryKey: [...filmKey.all, filters],
        initialPageParam: 0,
        queryFn: ({pageParam, signal}) => {
            const queryParams = {
                ...filters,
                page_number: pageParam,
                limit: 30
            }

            return filmClientApi.getFilms(queryParams, signal)
        },
        getNextPageParam: (lastPage, _allPages, lastPageParam, _allPageParams) => {
            return lastPage.hasMore ? lastPageParam + 1 : undefined
        },
        placeholderData: keepPreviousData,
    })

    const films = useMemo(
        () => data?.pages.flatMap((page) => page.films) ?? [],
        [data]
    );

    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = triggerRef.current;
        if (!element || !hasNextPage) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            { rootMargin: "600px" }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    if (isPending) {
        return <FilmGridSkeleton showHeader={false} count={10} />;
    }

    if (films.length === 0) {
        return <FilmEmptyState search={filters.search} />;
    }

    console.log(films)

    return (
        <>
            <div className={view === "list" ? styles.list : styles.grid}>
                {films.map((film) => (
                    <FilmCard key={film.id} film={film} view={view} />
                ))}
            </div>

            <div ref={triggerRef} className={styles.loadTrigger}>
                {isFetchingNextPage && (
                    <div className={styles.loader} role="status" aria-label="Loading more films">
                        <span className={styles.loaderTrack}>
                            <span className={styles.loaderBar} />
                        </span>
                    </div>
                )}

                {!hasNextPage && films.length > 0 && (
                    <span className={styles.endLabel}>End of archive</span>
                )}
            </div>
        </>
    )
}