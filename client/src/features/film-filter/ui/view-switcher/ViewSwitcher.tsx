"use client";

import { LayoutGrid, List } from "lucide-react";
import styles from "./ViewSwitcher.module.scss";
import { ViewType } from "@/entities/film/model/constants";
import { useFilmView } from "@/entities/film/model/use-film-view";

export function ViewSwitcher() {
    const [currentView, setView] = useFilmView();

    const handleChangeView = (view: ViewType) => {
        if (view === currentView) return;
        setView(view);
    };

    return (
        <div className={styles.viewSwitcher}>
            <button
                type="button"
                title="Poster Grid View"
                aria-pressed={currentView === "grid"}
                onClick={() => handleChangeView("grid")}
                className={
                    currentView === "grid"
                        ? `${styles.viewBtn} ${styles.viewBtnActive}`
                        : styles.viewBtn
                }
            >
                <LayoutGrid size={16} />
            </button>
            <button
                type="button"
                title="Linear List View"
                aria-pressed={currentView === "list"}
                onClick={() => handleChangeView("list")}
                className={
                    currentView === "list"
                        ? `${styles.viewBtn} ${styles.viewBtnActive}`
                        : styles.viewBtn
                }
            >
                <List size={16} />
            </button>
        </div>
    );
}
