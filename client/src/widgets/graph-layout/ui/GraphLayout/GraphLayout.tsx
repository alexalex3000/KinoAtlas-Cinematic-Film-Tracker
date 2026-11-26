"use client"

import { useCallback } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    Panel,
    useNodesState,
    useEdgesState,
    addEdge,
    type Node,
    type Edge,
    type OnConnect,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

type AppNode = Node<{ label: string }>;

const initialNodes: AppNode[] = [
    { id: '1', type: 'input', position: { x: 250, y: 0 }, data: { label: 'Старт' } },
    { id: '2', position: { x: 250, y: 120 }, data: { label: 'Обработка' } },
];

const initialEdges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2' },
];

export default function GridLayout() {
    const [nodes, setNodes, onNodesChange] = useNodesState<AppNode>(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(initialEdges);

    const onConnect: OnConnect = useCallback(
        (params) => setEdges((eds) => addEdge(params, eds)),
        [setEdges]
    );

    const addNode = () => {
        const id = crypto.randomUUID();
        const newNode: AppNode = {
            id,
            position: { x: Math.random() * 400, y: Math.random() * 400 },
            data: { label: `Новый узел` },
        };
        setNodes((nds) => [...nds, newNode]);
    };

    return (
        <div style={{ width: '100vw', height: '100vh' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                fitView
            >
                <Background gap={16} size={1} />
                <Controls />
                <Panel position="top-right">
                    <button onClick={addNode}>+ Добавить узел</button>
                </Panel>
            </ReactFlow>
        </div>
    );
}