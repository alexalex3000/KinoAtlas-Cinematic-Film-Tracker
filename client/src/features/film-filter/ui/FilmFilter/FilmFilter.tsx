import styles from "./FilmFilter.module.scss";
import { Dropdown } from "@/shared/ui/drop-down/Dropdown";
import {HideWatchedToggle} from "@/features/film-filter/ui/hide-watched-toogle/HideWatchedToggle";
import {ViewSwitcher} from "@/features/film-filter/ui/view-switcher/ViewSwitcher";
import {MobileFilterButton} from "@/features/film-filter/ui/mobile-filter/MobileFilterButton";
import ChangeGenreButtons from "@/features/film-filter/ui/ChangeGenreButtons/ChangeGenreButtons";


const DROPDOWNS = [
    {
        key: "decade",
        label: "Decade",
        value: "2020s",
        options: ["All Years", "2020s", "2010s", "2000s", "1990s", "Classic"],
        hideOnMobile: true,
    },
    {
        key: "min-rating",
        label: "Min Rating",
        value: "7.5+",
        options: ["Any", "6.5", "7.0", "7.5", "8.0", "8.5"],
        accent: true,
        hideOnMobile: true,
    },
    {
        key: "sort",
        label: "Sort",
        value: "Trending",
        options: ["Trending", "Top Rated", "Newest", "Most Popular"],
    },
];

export function FilmFilter() {
    return (
        <section className={styles.bar}>
            <div className={styles.inner}>
               <ChangeGenreButtons/>

                <div className={styles.controls}>
                    <div className={styles.dropdowns}>
                        {DROPDOWNS.map((item) => (
                            <Dropdown
                                key={item.key}
                                label={item.label}
                                value={item.value}
                                paramKey={item.key}
                                options={item.options}
                                accent={item.accent ?? false}
                                hideOnMobile={item.hideOnMobile}
                            />
                        ))}
                    </div>

                    <div className={styles.rightGroup}>
                        <HideWatchedToggle/>
                        <ViewSwitcher/>
                        <MobileFilterButton/>
                    </div>
                </div>
            </div>
        </section>
    );
}