"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { Actor } from "@/entities/actor/model/types";
import { GraphNodeMenu } from "../GraphNodeMenu/GraphNodeMenu";
import styles from "./ActorNode.module.scss";

export type ActorNodeData = {
    person: Actor;
    onOpenGraph?: (id: string) => void;
};

export type ActorFlowNode = Node<ActorNodeData, "actor">;

export function ActorNode({ data, selected }: NodeProps<ActorFlowNode>) {
    const { person, onOpenGraph } = data;
    const fullName = `${person.name} ${person.surname}`;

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
            <span className={styles.miniLabel}>{fullName}</span>

            <div className={styles.preview}>
                {selected && (
                    <GraphNodeMenu
                        pageHref={`/actors/${person.id}`}
                        pageLabel="Actor Page"
                        graphLabel="Actor → Films"
                        onOpenGraph={() => onOpenGraph?.(person.id)}
                        graphType={"actor-film"}
                    />
                )}

                <Image
                    src={person.avatar}
                    alt={fullName}
                    width={44}
                    height={44}
                    className={styles.avatar}
                />

                <div className={styles.info}>
                    <span className={styles.name}>{fullName}</span>
                    <span className={styles.meta}>
            <Star size={12} fill="currentColor" className={styles.star} />
            <span>{person.rating.toFixed(1)}</span>
            <span>·</span>
            <span>{person.films.length} films</span>
          </span>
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