"use client"

import styles from "./ChangeGenreButtons.module.scss";
import {ChangeGenreButton} from "@/shared/ui/buttons/change-genre/ChangeGenreButton";
import {useEffect} from "react";
import {usePathname, useRouter, useSearchParams} from "next/navigation";

const GENRES = [
    {
        key: "All",
    },
    {
        key: "Sci-Fi",
    },
    {
        key: "Thriller",
    },
    {
        key: "Drama",
    },
    {
        key: "Noir",
    },
    {
        key: "Animation",
    },
    {
        key: "Horror",
    },
    {
        key: "Documentary",
    },
];

export default function ChangeGenreButtons(){
    const path = usePathname()
    const route = useRouter()
    const queryParams = useSearchParams()

    useEffect(() => {
        const params = new URLSearchParams(queryParams.toString());
        if(!params.get("genre")){
            params.set("genre", "all")
        }
        route.replace(`${path}?${params.toString()}`, { scroll: false });
    }, []);

    return (
        <div className={styles.genres}>
            {GENRES.map((genre, index) => (
                   <ChangeGenreButton
                       key={genre.key}
                       label={genre.key}
                   />
            ))}
        </div>
    )
}