import styles from "./FilmFilter.module.scss";
import { Dropdown } from "@/shared/ui/drop-down/Dropdown";
import {HideWatchedToggle} from "@/features/film-filter/ui/hide-watched-toogle/HideWatchedToggle";
import {ViewSwitcher} from "@/features/film-filter/ui/view-switcher/ViewSwitcher";
import {MobileFilterButton} from "@/features/film-filter/ui/mobile-filter/MobileFilterButton";
import ChangeGenreButtons from "@/features/film-filter/ui/ChangeGenreButtons/ChangeGenreButtons";
import {DROPDOWNS} from "@/features/film-filter/model/constants";
import {FilmFilterParamsInit} from "@/features/film-filter/ui/FilmFilterParamsInit/FilmFilterParamsInit";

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
                        <FilmFilterParamsInit/>
                    </div>
                </div>
            </div>
        </section>
    );
}