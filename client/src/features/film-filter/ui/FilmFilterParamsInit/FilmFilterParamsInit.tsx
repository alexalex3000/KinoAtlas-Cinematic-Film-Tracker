"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
    DROPDOWNS,
    GENRES,
    watch,
} from "@/entities/film/model/constants";

const VALID_PARAMS: Record<string, { defaultValue: string; allowed?: string[] }> = {
    genre: {
        defaultValue: GENRES[0].key.toLowerCase(),
        allowed: GENRES.map((item) => item.key.toLowerCase()),
    },
    ...Object.fromEntries(
        DROPDOWNS.map((item) => [
            item.key,
            {
                defaultValue: item.value,
                allowed: Array.from(new Set([item.value, ...item.options])),
            },
        ])
    ),
    watch: {
        defaultValue: watch[1],
        allowed: watch,
    },
};

export function FilmFilterParamsInit() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());
        let changed = false;

        if (params.has("view")) {
            params.delete("view");
            changed = true;
        }

        for (const [key, config] of Object.entries(VALID_PARAMS)) {
            const current = params.get(key);
            const isValid =
                current !== null &&
                (!config.allowed || config.allowed.includes(current));

            if (!isValid) {
                params.set(key, config.defaultValue);
                changed = true;
            }
        }

        if (changed) {
            router.replace(`${pathname}?${params.toString()}`, { scroll: false });
        }
    }, [searchParams, pathname, router]);

    return null;
}
