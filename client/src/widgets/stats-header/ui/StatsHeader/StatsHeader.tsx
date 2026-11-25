import { Suspense } from "react";
import { Share } from "lucide-react";
import { Dropdown } from "@/shared/ui/drop-down/Dropdown";
import Button from "@/shared/ui/buttons/button/Button";
import styles from "./StatsHeader.module.scss";
import {BigButton} from "@/shared/ui/buttons/big-button/BigButton";

const PERIOD_OPTIONS = ["All Time", "2026", "2025", "Last 30 Days"];

export function StatsHeader() {
    async function handleExport() {
        "use server";
    }

    return (
        <section className={styles.header}>
            <div className={styles.left}>
                <div className={styles.eyebrow}>
                    <span className={styles.eyebrowDot} />
                    <span>Archival Telemetry</span>
                </div>

                <h1 className={styles.title}>
                    Personal Cinema Atlas <span className={styles.amp}>&amp;</span> Taste
                    Analytics
                </h1>

                <p className={styles.subtitle}>
                    Visualizing your cinematic journey, genre affinities, and film
                    universe connections across planetary archives.
                </p>
            </div>

            <div className={styles.actions}>
                <Suspense fallback={null}>
                    <Dropdown
                        paramKey="period"
                        label="Period"
                        value="All Time"
                        options={PERIOD_OPTIONS}
                        accent={false}
                    />
                </Suspense>

                <BigButton action={handleExport}>
                    <Share size={14} />
                    <span>Export Wrapped (PNG)</span>
                </BigButton>
            </div>
        </section>
    );
}