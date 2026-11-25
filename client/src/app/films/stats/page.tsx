import {StatsHeader} from "@/widgets/stats-header/ui/StatsHeader/StatsHeader";
import MiniStats from "@/widgets/mini-stats/ui/MiniStats/MiniStats";
import MapBlock from "@/widgets/stats-map/ui/Map/Map";

export default function StatsPage(){
    return (
        <div>
            <StatsHeader/>
            <MiniStats/>
            <MapBlock/>
        </div>
    )
}