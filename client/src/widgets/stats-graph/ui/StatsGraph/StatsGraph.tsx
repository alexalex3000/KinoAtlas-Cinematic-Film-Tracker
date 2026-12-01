"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import GraphCanvas from "@/features/graph-canvas/ui/GraphCanvas/GraphCanvas";
import { Graph } from "@/features/graph-canvas/model/types";
import { useGraphStore } from "@/widgets/stats-graph/model/GraphStore";
import styles from "./StatsGraph.module.scss";

const RELATIONS: [Graph, Graph][] = [
    ["user", "actor"],
    ["user", "author"],
    ["user", "film"],
    ["actor", "film"],
    ["author", "film"],
];

export default function StatsGraph() {
    const { start, end, setStart, setEnd } = useGraphStore();

    const currentIndex = Math.max(
        0,
        RELATIONS.findIndex(([s, e]) => s === start && e === end)
    );

    const goTo = (index: number) => {
        const nextIndex = (index + RELATIONS.length) % RELATIONS.length;
        const [nextStart, nextEnd] = RELATIONS[nextIndex];
        setStart(nextStart);
        setEnd(nextEnd);
    };

    return (
        <section className={styles.card}>
            <div className={styles.toolbar}>
                <div className={styles.titleGroup}>
          <span className={styles.relationBadge}>
            <span className={styles.relationDot} />
            <span>{start}</span>
            <span className={styles.relationArrow}>→</span>
            <span>{end}</span>
          </span>
                    <span className={styles.counter}>
            {currentIndex + 1} / {RELATIONS.length}
          </span>
                </div>

                <div className={styles.nav}>
                    <button
                        type="button"
                        aria-label="Previous graph"
                        onClick={() => goTo(currentIndex - 1)}
                        className={styles.arrowBtn}
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        type="button"
                        aria-label="Next graph"
                        onClick={() => goTo(currentIndex + 1)}
                        className={styles.arrowBtn}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <GraphCanvas key={`${start}-${end}`} start={start} end={end} />
        </section>
    );
}