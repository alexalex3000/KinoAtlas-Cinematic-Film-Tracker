"use client";

import { Sparkles } from "lucide-react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import styles from "./Chart.module.scss";

const DECADE_DATA = [
    { decade: "'60s", films: 4 },
    { decade: "'70s", films: 7 },
    { decade: "'80s", films: 11 },
    { decade: "'90s", films: 22 },
    { decade: "'00s", films: 31 },
    { decade: "'10s", films: 54 },
    { decade: "'20s", films: 48 },
];

export default function Chart() {
    return (
        <article className={styles.card}>
            <div className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>Chronology</span>
                    <h2 className={styles.title}>Films by Release Decade</h2>
                    <p className={styles.subtitle}>
                        Golden Era Affinity:{" "}
                        <span className={styles.highlight}>2010s &amp; 2020s</span> (68% of
                        logged volume)
                    </p>
                </div>
                <span className={styles.count}>7 Decades</span>
            </div>

            <div className={styles.chartWrap}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={DECADE_DATA}
                        margin={{ top: 12, right: 12, left: 12, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="decadeAmber" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#f5a623" stopOpacity={0.35} />
                                <stop offset="100%" stopColor="#f5a623" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            vertical={false}
                            stroke="rgba(255, 255, 255, 0.05)"
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="decade"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#8a90a2", fontSize: 11 }}
                            dy={8}
                        />

                        <YAxis hide domain={[0, "dataMax + 10"]} />

                        <Tooltip
                            cursor={{ stroke: "rgba(245, 166, 35, 0.35)", strokeWidth: 1 }}
                            content={({ active, payload, label }) => {
                                if (!active || !payload?.length) return null;
                                return (
                                    <div className={styles.tooltip}>
                                        <span className={styles.tooltipLabel}>{label}</span>
                                        <span className={styles.tooltipValue}>
                                            {payload[0].value} films
                                        </span>
                                    </div>
                                );
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="films"
                            stroke="#f5a623"
                            strokeWidth={2}
                            fill="url(#decadeAmber)"
                            dot={{
                                r: 4,
                                fill: "#121318",
                                stroke: "#f5a623",
                                strokeWidth: 2,
                            }}
                            activeDot={{
                                r: 6,
                                fill: "#f5a623",
                                stroke: "#ffddb4",
                                strokeWidth: 2,
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </article>
    );
}