"use client"

import styles from "./Navigation.module.scss";
import Link from "next/link";
import {usePathname} from "next/navigation";

interface Props{
    navItems: { href: string, label: string }[]
}

export default function Navigation({navItems}:Props){
    const pathname = usePathname();

    return (
        <nav className={styles.nav}>
            {navItems.map((item) => {
                const isActive =
                    item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={
                            isActive
                                ? `${styles.navLink} ${styles.navLinkActive}`
                                : styles.navLink
                        }
                    >
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    )
}