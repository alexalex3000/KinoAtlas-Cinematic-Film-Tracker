"use client";

import { LayoutGrid, List } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "./ViewSwitcher.module.scss";
import {useEffect} from "react";
import {ViewType} from "@/features/film-filter/model/constants";

export function ViewSwitcher() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const currentView: ViewType =
        searchParams.get("view") === "list" ? "list" : "grid";

    const handleChangeView = (view: ViewType) => {
        if (view === currentView) return;
        const params = new URLSearchParams(searchParams.toString());
        params.set("view", view);
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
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