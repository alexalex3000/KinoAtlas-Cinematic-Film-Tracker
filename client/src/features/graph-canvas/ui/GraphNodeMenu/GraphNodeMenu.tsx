"use client";

import Link from "next/link";
import { ArrowUpRight, Network } from "lucide-react";
import styles from "./GraphNodeMenu.module.scss";
import {useGraphStore} from "@/widgets/stats-graph/model/GraphStore";
import {Graph, GraphRelation} from "@/features/graph-canvas/model/types";

interface Props {
    pageHref: string;
    pageLabel?: string;
    graphLabel: string;
    graphType: GraphRelation,
    onOpenGraph: () => void;
}

export function GraphNodeMenu({pageHref, pageLabel = "Open Page", graphLabel = "Explore Graph", onOpenGraph, graphType}: Props) {
    const setStart = useGraphStore(state => state.setStart)
    const setEnd = useGraphStore(state => state.setEnd)

    const handleClick = () => {
        const [start, end] = graphType.split("-")

        setStart(start as Graph)
        setEnd(end as Graph)

        onOpenGraph()
    }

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
                onClick={handleClick}
                className={`${styles.item} ${styles.itemAccent}`}
            >
                <span>{graphLabel}</span>
                <Network size={13} />
            </button>
        </div>
    );
}