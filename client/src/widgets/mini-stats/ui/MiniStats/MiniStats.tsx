import { ArrowUp, Clock, Star } from "lucide-react";
import styles from "./MiniStats.module.scss";
import MiniStat, {MiniStatProps} from "@/widgets/mini-stats/ui/MiniStat/MiniStat";

const KPI_ITEMS: MiniStatProps[] = [
    {
        title: "01 // Total Archive",
        value: 142,
        unit: "Titles",
        badge: (
            <>
                <ArrowUp size={12} />
                <span>+18 mo</span>
            </>
        ),
        description: "Annual Target (170)",
        meta: "84%",
        progress: 84,
    },
    {
        title: "02 // In Queue",
        value: 38,
        unit: "Watchlist",
        badge: <span className={styles.mutedBadge}>PRIORITY HIGH</span>,
        description: (
            <span className={styles.nextUp}>
        <span className={styles.nextUpDot} />
        <span>
          Next up: <em className={styles.italic}>The Zone of Interest</em>
        </span>
      </span>
        ),
    },
    {
        title: "03 // Screen Time",
        value: "298.5",
        unit: "Hrs",
        badge: <Clock size={14} className={styles.iconMuted} />,
        description: "Equiv: ~12.4 full days",
        meta: "17,910 min",
    },
    {
        title: "04 // Mean Score",
        value: "8.1",
        unit: "/ 10",
        accent: true,
        badge: (
            <span className={styles.stars}>
        <Star size={12} fill="currentColor" />
        <Star size={12} fill="currentColor" />
        <Star size={12} fill="currentColor" />
        <Star size={12} fill="currentColor" />
        <Star size={12} />
      </span>
        ),
        description: (
            <span>
        Peak rating decade:{" "}
                <span className={styles.highlight}>2010s (8.6)</span>
      </span>
        ),
    },
];

export default function MiniStats() {
    return (
        <section className={styles.section}>
            <div className={styles.grid}>
                {KPI_ITEMS.map((item) => (
                    <MiniStat key={item.title} {...item} />
                ))}
            </div>
        </section>
    );
}