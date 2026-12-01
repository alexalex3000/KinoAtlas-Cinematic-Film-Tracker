import {Graph} from "@/features/graph-canvas/model/types";
import {create} from "zustand";

interface GraphStore{
    start: Graph,
    end: Graph,
    setStart: (start: Graph) => void,
    setEnd: (end: Graph) => void
}

export const useGraphStore = create<GraphStore>((set) => ({
    start: "user",
    end: "film",
    setStart: (start) => set({start}),
    setEnd: (end) => set({end})
}))