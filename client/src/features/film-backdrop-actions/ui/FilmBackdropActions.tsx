"use client";

import {
    ArrowRight,
    BookmarkCheck,
    BookmarkPlus,
    Check,
    Heart,
} from "lucide-react";
import styles from "./FilmBackdropActions.module.scss";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userClientApi } from "@/entities/user/api/user-client.api";
import { filmKey } from "@/entities/film/api/film.key";
import { FilmFilters } from "@/entities/film/model/types";
import { filmClientApi } from "@/entities/film/api/film-client.api";
import { UserFilmStatus } from "@/entities/user/model/types";
import {useUserStore} from "@/entities/user/model/user-store";

interface Props {
    filmId: string;
}

export default function FilmBackdropActions({ filmId }: Props) {
    const queryClient = useQueryClient();

    const statAction = useUserStore(state => state.statAction)

    const { data, isPending: isStatusPending } = useQuery({
        queryKey: filmKey.status(filmId),
        queryFn: ({ signal }) => filmClientApi.getFilmStatus(filmId, signal),
    });

    const {
        mutate,
        isPending: isMutating,
        variables,
    } = useMutation({
        mutationFn: userClientApi.toggleFilmStatus,
        onSuccess: (res) => {
            queryClient.setQueryData<{ filmStats: UserFilmStatus }>(
                filmKey.status(filmId),
                (old) => ({
                    filmStats: {
                        watched: old?.filmStats.watched ?? false,
                        wanted: old?.filmStats.wanted ?? false,
                        favorite: old?.filmStats.favorite ?? false,
                        [res.role]: res.active,
                    },
                }),
            );

            if (res.role === "watched") {
                statAction("watched", res.active ? "increment" : "decrement")

                queryClient.invalidateQueries({
                    queryKey: filmKey.all,
                    predicate: (query) => {
                        const filters = query.queryKey[1] as
                            | FilmFilters
                            | undefined;
                        return Boolean(filters?.hide_watched);
                    },
                });
            }

            if (res.role === "wanted") {
                statAction("wanted", res.active ? "increment" : "decrement")
            }

            if (res.role === "favorite") {
                statAction("favorite", res.active ? "increment" : "decrement")
            }
        },
    });

    const isWatched = data?.filmStats.watched ?? false;
    const isWanted = data?.filmStats.wanted ?? false;
    const isFavorite = data?.filmStats.favorite ?? false;

    const handleWatched = () => {
        mutate({ filmId, role: "watched" });
    };

    const handleWanted = () => {
        mutate({ filmId, role: "wanted" });
    };

    const handleFavorite = () => {
        mutate({ filmId, role: "favorite" });
    };

    return (
        <div className={styles.actions} data-film-id={filmId}>
            <button
                type="button"
                aria-pressed={isWatched}
                disabled={
                    isStatusPending ||
                    (isMutating && variables?.role === "watched")
                }
                className={
                    isWatched ? styles.watchedActive : styles.primaryButton
                }
                onClick={handleWatched}
            >
                <Check
                    size={16}
                    strokeWidth={2.2}
                    className={isWatched ? styles.accentIcon : undefined}
                />
                <span>{isWatched ? "Watched" : "Mark Watched"}</span>
            </button>

            <button
                type="button"
                aria-pressed={isWanted}
                disabled={
                    isStatusPending ||
                    (isMutating && variables?.role === "wanted")
                }
                className={
                    isWanted
                        ? styles.secondaryButtonActive
                        : styles.secondaryButton
                }
                onClick={handleWanted}
            >
                {isWanted ? (
                    <BookmarkCheck
                        size={16}
                        strokeWidth={1.9}
                        className={styles.accentIcon}
                    />
                ) : (
                    <BookmarkPlus size={16} strokeWidth={1.9} />
                )}
                <span>{isWanted ? "In Watchlist" : "Watchlist"}</span>
            </button>

            <button
                type="button"
                aria-label={
                    isFavorite ? "Remove from favorites" : "Add to favorites"
                }
                title={isFavorite ? "Favorited" : "Favorite"}
                aria-pressed={isFavorite}
                disabled={
                    isStatusPending ||
                    (isMutating && variables?.role === "favorite")
                }
                className={
                    isFavorite ? styles.iconButtonActive : styles.iconButton
                }
                onClick={handleFavorite}
            >
                <Heart
                    size={16}
                    strokeWidth={1.9}
                    fill={isFavorite ? "currentColor" : "none"}
                    className={isFavorite ? styles.accentIcon : undefined}
                />
            </button>

            <button type="button" className={styles.connectionsButton}>
                <span>Explore Connections</span>
                <ArrowRight
                    size={15}
                    strokeWidth={1.9}
                    className={styles.arrowIcon}
                />
            </button>
        </div>
    );
}
