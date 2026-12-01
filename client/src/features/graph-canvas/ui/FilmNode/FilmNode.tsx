"use client";

import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { Film } from "@/entities/film/model/types";
import { FilmPoster } from "@/shared/ui/FilmPoster/FilmPoster";
import { GraphNodeMenu } from "../GraphNodeMenu/GraphNodeMenu";
import styles from "./FilmNode.module.scss";
import Link from "next/link";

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
                        graphLabel="Film-Cast"
                        onOpenGraph={() => onOpenGraph?.(film.id)}
                        graphType={"film-actor"}
                    />
                )}

                <Link href={"/films/catalog/1"}>
                    <FilmPoster />
                </Link>
            </div>

            <Handle
                type="source"
                position={Position.Right}
                className={styles.handle}
            />
        </div>
    );
}