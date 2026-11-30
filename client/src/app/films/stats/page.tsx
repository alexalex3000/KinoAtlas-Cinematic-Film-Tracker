import {StatsHeader} from "@/widgets/stats-header/ui/StatsHeader/StatsHeader";
import MiniStats from "@/widgets/mini-stats/ui/MiniStats/MiniStats";
import GraphCanvas from "@/features/graph-canvas/ui/GraphCanvas/GraphCanvas";
import {TopMemberSlider} from "@/widgets/member-rating/ui/TopMemberSlider/TopMemberSlider";
import {TopAuthors} from "@/widgets/member-rating/ui/TopAuthors/TopAuthors";
import {TopActors} from "@/widgets/member-rating/ui/TopActors/TopActors";
import StatsGraph from "@/widgets/stats-graph/ui/StatsGraph/StatsGraph";

export default function StatsPage(){
    return (
        <div>
            <StatsHeader/>
            <MiniStats/>
            <TopMemberSlider
                slides={[
                    {
                        key: "authors",
                        label: "Directors",
                        content: <TopAuthors />,
                    },
                    {
                        key: "actors",
                        label: "Actors",
                        content: <TopActors />,
                    },
                ]}
            />
            <StatsGraph/>
        </div>
    )
}