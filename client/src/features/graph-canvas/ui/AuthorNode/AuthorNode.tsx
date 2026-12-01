"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { Author } from "@/entities/author/model/types";
import { GraphNodeMenu } from "../GraphNodeMenu/GraphNodeMenu";
import styles from "../ActorNode/ActorNode.module.scss";

export type AuthorNodeData = {
    person: Author;
    onOpenGraph?: (id: string) => void;
};

export type AuthorFlowNode = Node<AuthorNodeData, "author">;

export function AuthorNode({ data, selected }: NodeProps<AuthorFlowNode>) {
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

            <span className={`${styles.halo} ${styles.haloAuthor}`} />
            <span className={`${styles.dot} ${styles.dotAuthor}`} />
            <span className={styles.miniLabel}>{fullName}</span>

            <div className={styles.preview}>
                {selected && (
                    <GraphNodeMenu
                        pageHref={`/directors/${person.id}`}
                        pageLabel="Director Page"
                        graphLabel="Author → Films"
                        onOpenGraph={() => onOpenGraph?.(person.id)}
                        graphType={"author-film"}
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