"use client";

import { useCallback, useSyncExternalStore } from "react";
import { ViewType } from "@/entities/film/model/constants";

const STORAGE_KEY = "kinoatlas_film_view";
const VIEW_CHANGE_EVENT = "kinoatlas-film-view-change";

function getSnapshot(): ViewType {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return stored === "list" ? "list" : "grid";
    } catch {
        return "grid";
    }
}

function getServerSnapshot(): ViewType {
    return "grid";
}

function subscribe(callback: () => void): () => void {
    const handleStorage = (event: StorageEvent) => {
        if (event.key === null || event.key === STORAGE_KEY) {
            callback();
        }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(VIEW_CHANGE_EVENT, callback);

    return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(VIEW_CHANGE_EVENT, callback);
    };
}

export function useFilmView(): [ViewType, (next: ViewType) => void] {
    const view = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const setView = useCallback((next: ViewType) => {
        try {
            window.localStorage.setItem(STORAGE_KEY, next);
        } catch {}
        window.dispatchEvent(new Event(VIEW_CHANGE_EVENT));
    }, []);

    return [view, setView];
}
