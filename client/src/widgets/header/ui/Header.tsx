import styles from "./Header.module.scss";
import Navigation from "@/features/navigation/ui/Navigation";
import HeaderSearch from "@/features/search-header/ui/HeaderSearch";
import Logo from "@/shared/ui/logo/Logo";
import HeaderActions from "@/features/header-actions/ui/HeaderActions";

const NAV_ITEMS = [
    {href: "/films/catalog", label: "Catalog"},
    {href: "/films/library", label: "My Library"},
    {href: "/films/stats", label: "Atlas & Stats"},
];

export function Header() {

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <div className={styles.left}>
                    <Logo/>
                    <Navigation navItems={NAV_ITEMS}/>
                </div>

                <HeaderSearch/>

                <HeaderActions/>
            </div>
        </header>
    );
}