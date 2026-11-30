"use client";

import Link from "next/link";
import { ArrowUpRight, Network } from "lucide-react";
import styles from "./GraphNodeMenu.module.scss";

interface Props {
    pageHref: string;
    pageLabel?: string;
    graphLabel?: string;
    onOpenGraph: () => void;
}

export function GraphNodeMenu({
                                  pageHref,
                                  pageLabel = "Open Page",
                                  graphLabel = "Explore Graph",
                                  onOpenGraph,
                              }: Props) {
    return (
        <div
            className={`${styles.menu} nodrag nopan`}
            onClick={(e) => e.stopPropagation()}
        >
            <Link href={pageHref} className={styles.item}>
                <span>{pageLabel}</span>
                <ArrowUpRight size={13} />
            </Link>

            <button
                type="button"
                onClick={onOpenGraph}
                className={`${styles.item} ${styles.itemAccent}`}
            >
                <span>{graphLabel}</span>
                <Network size={13} />
            </button>
        </div>
    );
}