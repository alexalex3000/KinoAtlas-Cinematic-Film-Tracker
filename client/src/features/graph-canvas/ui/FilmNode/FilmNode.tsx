"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { Film } from "@/entities/film/model/types";
import { GraphNodeMenu } from "../GraphNodeMenu/GraphNodeMenu";
import styles from "./FilmNode.module.scss";

export type FilmNodeData = {
    film: Film;
    onOpenGraph?: (id: string) => void;
};

export type FilmFlowNode = Node<FilmNodeData, "film">;

export function FilmNode({ data, selected }: NodeProps<FilmFlowNode>) {
    const { film, onOpenGraph } = data;

    return (
        <div
            className={selected ? `${styles.node} ${styles.nodeOpen}` : styles.node}
        >
            <Handle
                type="target"
                position={Position.Left}
                className={styles.handle}
            />

            <span className={styles.halo} />
            <span className={styles.dot} />
            <span className={styles.miniLabel}>{film.title}</span>

            <div className={styles.previewWrap}>
                {selected && (
                    <GraphNodeMenu
                        pageHref={`/films/${film.id}`}
                        pageLabel="Film Page"
                        graphLabel="Film → Cast"
                        onOpenGraph={() => onOpenGraph?.(film.id)}
                    />
                )}

                <div className={styles.posterCard}>
                    <Image
                        src={film.postUrl}
                        alt={film.title}
                        fill
                        sizes="164px"
                        className={styles.posterImg}
                    />
                    <div className={styles.posterScrim} />

                    <span className={styles.ratingBadge}>
            <Star size={10} fill="currentColor" />
            <span>{film.rating.toFixed(1)}</span>
          </span>

                    <div className={styles.posterFooter}>
                        <span className={styles.posterTitle}>{film.title}</span>
                        <div className={styles.posterBadges}>
                            <span className={styles.posterTag}>{film.camera}</span>
                            <span className={styles.posterDuration}>
                {film.duration} MIN
              </span>
                        </div>
                    </div>
                </div>
            </div>

            <Handle
                type="source"
                position={Position.Right}
                className={styles.handle}
            />
        </div>
    );
}