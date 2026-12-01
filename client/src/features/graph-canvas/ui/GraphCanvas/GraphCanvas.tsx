"use client";

import {
    Background,
    BackgroundVariant,
    Controls,
    Edge,
    Node,
    NodeTypes,
    ReactFlow,
    useEdgesState,
    useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import styles from "./GraphCanvas.module.scss";
import {Graph} from "@/features/graph-canvas/model/types";
import {UserNode} from "@/features/graph-canvas/ui/UserNode/UserNode";
import {ActorNode} from "@/features/graph-canvas/ui/ActorNode/ActorNode";
import {FilmNode} from "@/features/graph-canvas/ui/FilmNode/FilmNode";
import {AuthorNode} from "@/features/graph-canvas/ui/AuthorNode/AuthorNode";
import {nodeBuilder} from "@/features/graph-canvas/model/nodeBuilder";
import {useGraphStore} from "@/widgets/stats-graph/model/GraphStore";

interface Props {
    start: Graph;
    end: Graph;
}

const nodeTypes: NodeTypes = {
    user: UserNode,
    actor: ActorNode,
    film: FilmNode,
    author: AuthorNode,
};

export default function GraphCanvas({ start, end }: Props) {
    const [initialNodes, initialEdges] = nodeBuilder[`${start}-${end}`]?.() ?? [[], []]
    const [nodes, , onNodesChange] = useNodesState<Node>(initialNodes);
    const [edges, , onEdgesChange] = useEdgesState<Edge>(initialEdges);

    return (
        <div className={styles.canvasWrap} data-relation={`${start}-${end}`}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                proOptions={{ hideAttribution: true }}
                fitView
                fitViewOptions={{ padding: 0.45 }}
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