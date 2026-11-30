"use client";

import { Handle, NodeProps, Position } from "@xyflow/react";
import styles from "./UserNode.module.scss";

export function UserNode({ selected }: NodeProps) {
    return (
        <div className={styles.node}>
            <Handle
                type="target"
                position={Position.Left}
                className={styles.handle}
            />
            <span className={styles.halo} />
            <span
                className={
                    selected ? `${styles.dot} ${styles.dotSelected}` : styles.dot
                }
            />
            <span className={styles.label}>You</span>
            <Handle
                type="source"
                position={Position.Right}
                className={styles.handle}
            />
        </div>
    );
}