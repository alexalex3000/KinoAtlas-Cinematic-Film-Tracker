"use client"

import styles from "./HeaderSearch.module.scss";
import {Plus, Search} from "lucide-react";
import {useEffect, useState} from "react";
import {useDebounce} from "@/shared/lib/use-debounce";
import {usePathname, useRouter, useSearchParams} from "next/navigation";

export default function HeaderSearch(){
    const searchParams = useSearchParams()
    const router = useRouter()
    const pathname = usePathname()

    const [value, setValue] = useState<string>(() => {
        const defaultValue = searchParams.get("search")

        return defaultValue || ""
    })

    const debounceValue = useDebounce(value)

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString())

        const normalized = debounceValue.trim();
        if (normalized) {
            params.set("search", normalized);
        } else {
            params.delete("search");
        }

        const qs = params.toString();
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, [debounceValue]);

    return (
        <div className={styles.searchDesktop}>
            <div className={styles.searchBox}>
                <Search size={16} className={styles.searchIcon}/>
                <input
                    type="text"
                    maxLength={100}
                    value={value}
                    onChange={(e) => {setValue(e.target.value)}}
                    placeholder="Search the film atlas..."
                    className={styles.searchInput}
                />
            </div>
        </div>
    )
}