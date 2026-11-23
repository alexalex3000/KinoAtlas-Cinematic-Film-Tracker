import styles from "./FilmFilter.module.scss";
import { ChangeGenreButton } from "@/shared/ui/buttons/change-genre/ChangeGenreButton";
import { Dropdown } from "@/shared/ui/drop-down/Dropdown";
import {HideWatchedToggle} from "@/shared/ui/buttons/hide-watched-toogle/HideWatchedToggle";
import {ViewSwitcher} from "@/shared/ui/buttons/view-switcher/ViewSwitcher";
import {MobileFilterButton} from "@/shared/ui/buttons/mobile-filter/MobileFilterButton";

const GENRES = [
    {
        key: "All",
        action: async () => {
            "use server";
        },
    },
    {
        key: "Sci-Fi",
        action: async () => {
            "use server";
        },
    },
    {
        key: "Thriller",
        action: async () => {
            "use server";
        },
    },
    {
        key: "Drama",
        action: async () => {
            "use server";
        },
    },
    {
        key: "Noir",
        action: async () => {
            "use server";
        },
    },
    {
        key: "Animation",
        action: async () => {
            "use server";
        },
    },
    {
        key: "Horror",
        action: async () => {
            "use server";
        },
    },
    {
        key: "Documentary",
        action: async () => {
            "use server";
        },
    },
];

const DROPDOWNS = [
    {
        key: "decade",
        label: "Decade",
        value: "2020s",
        options: ["All Years", "2020s", "2010s", "2000s", "1990s", "Classic"],
        hideOnMobile: true,
        action: async (value: string) => {
            "use server";
        },
    },
    {
        key: "min-rating",
        label: "Min Rating",
        value: "7.5+",
        options: ["Any", "6.5+", "7.0+", "7.5+", "8.0+", "8.5+"],
        accent: true,
        hideOnMobile: true,
        action: async (value: string) => {
            "use server";
        },
    },
    {
        key: "sort",
        label: "Sort",
        value: "Trending",
        options: ["Trending", "Top Rated", "Newest", "Most Popular"],
        action: async (value: string) => {
            "use server";
        },
    },
];

async function handleToggleWatched() {
    "use server";
}

async function handleChangeView() {
    "use server";
}

async function handleOpenMobileFilters() {
    "use server";
}

export function FilmFilter() {
    return (
        <section className={styles.bar}>
            <div className={styles.inner}>
                <div className={styles.genres}>
                    {GENRES.map((genre, index) => (
                        <ChangeGenreButton
                            key={genre.key}
                            label={genre.key}
                            active={index === 0}
                            action={genre.action}
                        />
                    ))}
                </div>

                <div className={styles.controls}>
                    <div className={styles.dropdowns}>
                        {DROPDOWNS.map((item) => (
                            <Dropdown
                                key={item.key}
                                label={item.label}
                                value={item.value}
                                options={item.options}
                                accent={item.accent ?? false}
                                hideOnMobile={item.hideOnMobile}
                                action={item.action}
                            />
                        ))}
                    </div>

                    <div className={styles.rightGroup}>
                        <HideWatchedToggle action={handleToggleWatched} />
                        <ViewSwitcher action={handleChangeView} />
                        <MobileFilterButton action={handleOpenMobileFilters} />
                    </div>
                </div>
            </div>
        </section>
    );
}