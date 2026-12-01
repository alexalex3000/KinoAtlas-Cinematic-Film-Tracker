"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Graph } from "@/features/graph-canvas/model/types";
import { useGraphStore } from "@/widgets/stats-graph/model/GraphStore";
import styles from "./ExploreGraphButton.module.scss";

interface Props {
    start: Graph;
    end: Graph;
    href?: string;
}

export function ExploreGraphButton({ start, end, href = "/atlas" }: Props) {
    const router = useRouter();
    const setStart = useGraphStore((state) => state.setStart);
    const setEnd = useGraphStore((state) => state.setEnd);

    const handleClick = () => {
        setStart(start);
        setEnd(end);
        router.push(href);
    };

    return (
        <button type="button" onClick={handleClick} className={styles.button}>
      <span className={styles.mainCell}>
        <span className={styles.label}>Explore in Atlas</span>
        <svg
            width="24"
            height="18"
            viewBox="0 0 24 18"
            fill="none"
            className={styles.miniGraph}
        >
          <path
              d="M12 4L5 14M12 4L19 13M5 14L19 13"
              strokeWidth="1"
              className={styles.graphLines}
          />
          <circle
              cx="12"
              cy="4"
              r="2.2"
              fill="currentColor"
              className={styles.nodeTop}
          />
          <circle
              cx="5"
              cy="14"
              r="1.8"
              fill="#e3e1e9"
              className={styles.nodeLeft}
          />
          <circle
              cx="19"
              cy="13"
              r="1.8"
              fill="#b8acff"
              className={styles.nodeRight}
          />
        </svg>
      </span>

            <span className={styles.actionCell}>
        <ArrowUpRight size={16} className={styles.arrow} />
      </span>
        </button>
    );
}