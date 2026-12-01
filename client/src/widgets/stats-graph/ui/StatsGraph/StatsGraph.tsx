"use client"

import GraphCanvas from "@/features/graph-canvas/ui/GraphCanvas/GraphCanvas";
import {useGraphStore} from "@/widgets/stats-graph/model/GraphStore";

export default function StatsGraph(){
    const {start, end, setStart, setEnd} = useGraphStore()

    return (
        <GraphCanvas key={`${start}-${end}`} start={start} end={end}/>
    )
}