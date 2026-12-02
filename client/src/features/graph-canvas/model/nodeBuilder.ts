import { Edge, Node } from "@xyflow/react";
import { mockAuthors } from "@/entities/author/model/mock";
import { mockActors } from "@/entities/actor/model/mock";
import { MOCK_FILMS } from "@/entities/film/model/constants";
import {GraphRelation} from "@/features/graph-canvas/model/types";

export const nodeBuilder: Partial<Record<GraphRelation, () => [Node[], Edge[]]>> = {
    "user-author": (): [Node[], Edge[]] => {
        const initialNodes: Node[] = [
            {
                id: "user:me",
                type: "user",
                position: { x: 0, y: 0 },
                data: {},
            },
            ...mockAuthors.map((person, index) => {
                const angle = index * 2.39996;
                const radius = 60 + Math.sqrt(index + 1) * 50;

                return {
                    id: `author:${person.id}`,
                    type: "author",
                    position: {
                        x: Math.cos(angle) * radius,
                        y: Math.sin(angle) * radius,
                    },
                    data: {
                        person,
                        onOpenGraph: (id: string) => {
                            console.log("open author -> films:", id);
                        },
                    },
                };
            }),
        ];

        const initialEdges: Edge[] = mockAuthors.map((person) => ({
            id: `e-user-author-${person.id}`,
            source: "user:me",
            target: `author:${person.id}`,
            type: "straight",
            style: {
                stroke: "rgba(255, 255, 255, 0.16)",
                strokeWidth: 1.2,
            },
        }));

        return [initialNodes, initialEdges];
    },

    "user-actor": (): [Node[], Edge[]] => {
        const initialNodes: Node[] = [
            {
                id: "user:me",
                type: "user",
                position: { x: 0, y: 0 },
                data: {},
            },
            ...mockActors.map((person, index) => {
                const angle = index * 2.39996;
                const radius = 60 + Math.sqrt(index + 1) * 50;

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
                            console.log("open person -> films:", id);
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

        return [initialNodes, initialEdges];
    },

    "user-film": (): [Node[], Edge[]] => {
        const initialNodes: Node[] = [
            {
                id: "user:me",
                type: "user",
                position: { x: 0, y: 0 },
                data: {},
            },
            ...MOCK_FILMS.map((film, index) => {
                const angle = index * 2.39996;
                const radius = 60 + Math.sqrt(index + 1) * 50;

                return {
                    id: `film:${film.id}`,
                    type: "film",
                    position: {
                        x: Math.cos(angle) * radius,
                        y: Math.sin(angle) * radius,
                    },
                    data: {
                        film,
                    },
                };
            }),
        ];

        const initialEdges: Edge[] = MOCK_FILMS.map((film) => ({
            id: `e-user-film-${film.id}`,
            source: "user:me",
            target: `film:${film.id}`,
            type: "straight",
            style: {
                stroke: "rgba(255, 255, 255, 0.16)",
                strokeWidth: 1.2,
            },
        }));

        return [initialNodes, initialEdges];
    },

    "author-film": (): [Node[], Edge[]] => {
        const author = mockAuthors[0];

        const initialNodes: Node[] = [
            {
                id: `author:${author.id}`,
                type: "author",
                position: { x: 0, y: 0 },
                data: { person: author },
            },
            ...author.films.map((film, index) => {
                const angle = index * 2.39996;
                const radius = 60 + Math.sqrt(index + 1) * 50;

                return {
                    id: `film:${film.id}`,
                    type: "film",
                    position: {
                        x: Math.cos(angle) * radius,
                        y: Math.sin(angle) * radius,
                    },
                    data: {
                        film,
                        onOpenGraph: (id: string) => {
                            console.log("open film -> actors:", id);
                        },
                    },
                };
            }),
        ];

        const initialEdges: Edge[] = author.films.map((film) => ({
            id: `e-author-film-${film.id}`,
            source: `author:${author.id}`,
            target: `film:${film.id}`,
            type: "straight",
            style: {
                stroke: "rgba(255, 255, 255, 0.16)",
                strokeWidth: 1.2,
            },
        }));

        return [initialNodes, initialEdges];
    },

    "actor-film": (): [Node[], Edge[]] => {
        const actor = mockActors[0];

        const initialNodes: Node[] = [
            {
                id: `actor:${actor.id}`,
                type: "actor",
                position: { x: 0, y: 0 },
                data: { person: actor },
            },
            ...actor.films.map((film, index) => {
                const angle = index * 2.39996;
                const radius = 60 + Math.sqrt(index + 1) * 50;

                return {
                    id: `film:${film.id}`,
                    type: "film",
                    position: {
                        x: Math.cos(angle) * radius,
                        y: Math.sin(angle) * radius,
                    },
                    data: {
                        film,
                        onOpenGraph: (id: string) => {
                            console.log("open film -> actors:", id);
                        },
                    },
                };
            }),
        ];

        const initialEdges: Edge[] = actor.films.map((film) => ({
            id: `e-actor-film-${film.id}`,
            source: `actor:${actor.id}`,
            target: `film:${film.id}`,
            type: "straight",
            style: {
                stroke: "rgba(255, 255, 255, 0.16)",
                strokeWidth: 1.2,
            },
        }));

        return [initialNodes, initialEdges];
    },
    "film-actor": (): [Node[], Edge[]] => {
        const film = MOCK_FILMS[0];

        const initialNodes: Node[] = [
            {
                id: `film:${film.id}`,
                type: "film",
                position: { x: 0, y: 0 },
                data: { film: film },
            },
            ...mockActors.map((person, index) => {
                const angle = index * 2.39996;
                const radius = 60 + Math.sqrt(index + 1) * 50;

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
                            console.log("open person -> films:", id);
                        },
                    },
                };
            }),
        ];

        const initialEdges: Edge[] = mockActors.map((person) => ({
            id: `e-film-actor-${person.id}`,
            source: `film:${film.id}`,
            target: `actor:${person.id}`,
            type: "straight",
            style: {
                stroke: "rgba(255, 255, 255, 0.16)",
                strokeWidth: 1.2,
            },
        }));

        return [initialNodes, initialEdges];
    }
};