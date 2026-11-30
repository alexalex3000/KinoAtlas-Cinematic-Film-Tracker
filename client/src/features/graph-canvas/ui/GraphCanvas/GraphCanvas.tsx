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
import {mockActors} from "@/entities/actor/model/mock";

interface Props {
    start: Graph;
    end: Graph;
}

const nodeTypes: NodeTypes = {
    user: UserNode,
    actor: ActorNode,
};

const initialNodes: Node[] = [
    {
        id: "user:me",
        type: "user",
        position: { x: 0, y: 0 },
        data: {},
    },
    ...mockActors.map((person, index) => {
        const angle = index * 2.39996
        const radius = 60 + Math.sqrt(index + 1) * 50

        return {
            id: `actor:${person.id}`,
            type: "actor",
            position: {
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius,
            },
            data: {
                person,
                onOpenGraph: (id: string) => {
                    console.log("open actor -> films:", id);
                },
            },
        };
    }),
];

const initialEdges: Edge[] = mockActors.map((person) => ({
    id: `e-user-actor-${person.id}`,
    source: "user:me",
    target: `actor:${person.id}`,
    type: "straight",
    style: {
        stroke: "rgba(255, 255, 255, 0.16)",
        strokeWidth: 1.2,
    },
}));

export default function GraphCanvas({ start, end }: Props) {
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