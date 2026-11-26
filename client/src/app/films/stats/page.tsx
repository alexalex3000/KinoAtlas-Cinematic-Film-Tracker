import {StatsHeader} from "@/widgets/stats-header/ui/StatsHeader/StatsHeader";
import MiniStats from "@/widgets/mini-stats/ui/MiniStats/MiniStats";
import {TopActors} from "@/widgets/member-rating/ui/TopActors/TopActors";
import {TopMemberSlider} from "@/widgets/member-rating/ui/TopMemberSlider/TopMemberSlider";
import {TopAuthors} from "@/widgets/member-rating/ui/TopAuthors/TopAuthors";
import GraphLayout from "@/widgets/graph-layout/ui/GraphLayout/GraphLayout";

export default function StatsPage(){
    return (
        <div>
            <StatsHeader/>
            <MiniStats/>
            <TopMemberSlider
                slides={[
                    { key: "directors", label: "Directors", content: <TopAuthors/> },
                    { key: "actors", label: "Actors", content: <TopActors /> },
                ]}
            />
            <GraphLayout/>
        </div>
    )
}