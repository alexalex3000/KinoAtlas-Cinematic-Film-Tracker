export type Graph = "user" | "actor" | "author" | "film";

export type GraphRelation = `${Graph}-${Graph}`;

export interface StatsGraphProps {
    start: Graph;
    end: Graph;
}