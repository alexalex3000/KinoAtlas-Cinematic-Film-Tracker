import {StatsHeader} from "@/widgets/stats-header/ui/StatsHeader/StatsHeader";
import MiniStats from "@/widgets/mini-stats/ui/MiniStats/MiniStats";
import Chart from "@/widgets/stats-chart/ui/Chart/Chart";

export default function StatsPage(){
    return (
        <div>
            <StatsHeader/>
            <MiniStats/>
            <Chart/>
        </div>
    )
}