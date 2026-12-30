"use client"

import styles from "./FilmGridLayout.module.scss"
import {FilmCard} from "@/entities/film/ui/FilmCard/FilmCard";
import {filmApi} from "@/entities/film/api/film.api";
import {useInfiniteQuery} from "@tanstack/react-query";
import {filmKey} from "@/entities/film/api/film.key";
import {useEffect, useMemo, useRef} from "react";
import {FilmGridSkeleton} from "@/widgets/film-grid/ui/FilmGridSkeleton/FilmGridSkeleton";

export default function FilmGridLayout(){
    const {
        data,
        hasNextPage,
        fetchNextPage,
        isPending,
        isFetchingNextPage
    } = useInfiniteQuery({
        queryKey: filmKey.all,
        initialPageParam: 0,
        queryFn: ({pageParam, signal}) => filmApi.getFilms(pageParam, 20, signal),
        getNextPageParam: (lastPage, _allPages, lastPageParam, _allPageParams) => {
            return lastPage.hasMore ? lastPageParam + 1 : undefined
        }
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
    
    return (
        <>
            <div className={styles.grid}>
                {films.map((film) => (
                    <FilmCard key={film.id} film={film} />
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