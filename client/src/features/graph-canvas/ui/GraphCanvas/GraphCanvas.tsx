"use client";

import {
    Background,
    BackgroundVariant,
    Controls,
    Edge,
    Node,
    ReactFlow,
    useEdgesState,
    useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import styles from "./GraphCanvas.module.scss";
import {Graph} from "@/features/graph-canvas/model/types";

interface Props {
    start: Graph;
    end: Graph;
}

export default function GraphCanvas({ start, end }: Props) {
    const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

    return (
        <div className={styles.canvasWrap} data-relation={`${start}-${end}`}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                proOptions={{ hideAttribution: true }}
                fitView
            >
                <Background
                    variant={BackgroundVariant.Dots}
                    gap={22}
                    size={1}
                    color="rgba(255, 255, 255, 0.08)"
                />
                <Controls showInteractive={false} />
            </ReactFlow>
        </div>
    );
}