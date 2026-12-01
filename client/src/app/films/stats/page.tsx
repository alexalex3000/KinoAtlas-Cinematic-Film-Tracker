import { StatsHeader } from "@/widgets/stats-header/ui/StatsHeader/StatsHeader";
import MiniStats from "@/widgets/mini-stats/ui/MiniStats/MiniStats";
import { TopMemberSlider } from "@/widgets/member-rating/ui/TopMemberSlider/TopMemberSlider";
import { TopAuthors } from "@/widgets/member-rating/ui/TopAuthors/TopAuthors";
import { TopActors } from "@/widgets/member-rating/ui/TopActors/TopActors";
import StatsGraph from "@/widgets/stats-graph/ui/StatsGraph/StatsGraph";
import styles from "./styles.module.scss";
import MapBlock from "@/widgets/stats-map/ui/Map/Map";
import Chart from "@/widgets/stats-chart/ui/Chart/Chart";

export default function StatsPage() {
    return (
        <div className={styles.page}>
            <StatsHeader />
            <MiniStats />

            <div className={styles.content}>
                <div className={styles.analyticsRow}>
                    <div className={styles.cell}>
                        <MapBlock />
                    </div>
                    <div className={styles.cell}>
                        <Chart />
                    </div>
                </div>

                <div className={styles.bottomRow}>
                    <div className={styles.cell}>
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
                    </div>

                    <div className={styles.cell}>
                        <StatsGraph />
                    </div>
                </div>
            </div>
        </div>
    );
}