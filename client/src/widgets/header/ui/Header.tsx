"use client"

import styles from "./Header.module.scss";
import Navigation from "@/features/navigation/ui/Navigation";
import HeaderSearch from "@/features/search-header/ui/HeaderSearch";
import Logo from "@/shared/ui/logo/Logo";
import HeaderActions from "@/features/header-actions/ui/HeaderActions";
import {usePathname} from "next/navigation";

const NAV_ITEMS = [
    {href: "/films/catalog", label: "Catalog"},
    {href: "/films/library", label: "My Library"},
    {href: "/films/stats", label: "Atlas & Stats"},
];

const MATCH_PATHNAME = [
    "/films/catalog",
    "/films/library/watched",
    "/films/library/favorites",
    "/films/library/watchlist",
];

export function Header() {
    const pathname = usePathname()

    const withSearch = MATCH_PATHNAME.includes(pathname);

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <div className={styles.left}>
                    <Logo/>
                    <Navigation navItems={NAV_ITEMS}/>
                </div>

                {withSearch && <HeaderSearch key={pathname}/>}

                <HeaderActions/>
            </div>
        </header>
    );
}