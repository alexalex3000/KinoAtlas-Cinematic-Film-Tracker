"use client";

import { useMemo, useState } from "react";
import {
    ComposableMap,
    Geographies,
    Geography,
    Line,
    Marker, ZoomableGroup,
} from "react-simple-maps";
import { Country, Film } from "@/entities/film/model/types";
import {Coordinates, COUNTRY_COORDINATES} from "@/entities/film/model/county";
import styles from "./Map.module.scss";
import {MOCK_FILMS} from "@/entities/film/model/constants";

const GEO_URL =
    "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const POSTER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsbU9jbXtHuhyJIK8FLBq9KdxZc1sYD_WVwjSUk1zNIDFrTXFYE81B2P3cvSxWjU2BemjP_kh3k_x4D-sV7eMbyJL1_2pye4gtNR1XfuZk0XEf8Et415lWWT0s1glBJUA0Nf3hQ9ZtjnBHMwyuMohzJX3rXZ0yo8kyE5W_vqp6dNDJSs6o4BlkqxLJa8cPAheHE7Ofu8t8XE70zHP0k16gHadp27Mu4luxqiqO9bDl";

const MOCK_USER: { country: Country } = {
    country: "Russia",
};


interface FilmLine {
    country: Country;
    from: Coordinates;
    to: Coordinates;
    count: number;
}

function createUserFilmLines(
    userCountry: Country,
    films: Film[]
): FilmLine[] {
    const from = COUNTRY_COORDINATES[userCountry];
    if (!from) return [];

    const map = new Map<Country, FilmLine>();

    for (const film of films) {
        const to = COUNTRY_COORDINATES[film.country];
        if (!to) continue;

        const existing = map.get(film.country);
        if (existing) {
            existing.count += 1;
        } else {
            map.set(film.country, {
                country: film.country,
                from,
                to,
                count: 1,
            });
        }
    }

    return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

function getLineColor(count: number): string {
    if (count >= 20) return "#ff7a18";
    if (count >= 15) return "#f5a623";
    if (count >= 10) return "#ffc880";
    if (count >= 5) return "#38bdf8";
    return "#7b61ff";
}

export default function MapBlock() {
    const [hovered, setHovered] = useState<{ name: string; count: number } | null>(
        null
    );

    const lines = useMemo(
        () => createUserFilmLines(MOCK_USER.country, MOCK_FILMS),
        []
    );

    const userCoords = COUNTRY_COORDINATES[MOCK_USER.country];
    const topCountries = lines.slice(0, 5);
    const otherCount = lines.slice(5).reduce((sum, item) => sum + item.count, 0);

    return (
        <article className={styles.card}>
            <div className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>Cartography</span>
                    <h2 className={styles.title}>Global Cinema Reach</h2>
                </div>

                <span className={styles.exploredBadge}>
          <span className={styles.exploredDot} />
          <span>{lines.length} Countries Explored</span>
        </span>
            </div>

            <div className={styles.mapBox}>
                <ComposableMap
                    projection="geoMercator"
                    projectionConfig={{ scale: 110, center: [18, 28]}}
                    className={styles.mapSvg}
                >
                    <ZoomableGroup center={[37.6, 55.7]} zoom={2}>
                        <Geographies geography={GEO_URL}>
                            {({ geographies }) =>
                                geographies.map((geo) => (
                                    <Geography
                                        key={geo.rsmKey}
                                        geography={geo}
                                        className={styles.geography}
                                    />
                                ))
                            }
                        </Geographies>

                        {lines.map((line) => (
                            <Line
                                key={line.country}
                                from={line.from}
                                to={line.to}
                                stroke={getLineColor(line.count)}
                                strokeOpacity={0.75}
                                strokeWidth={1.1 + Math.min(line.count * 0.08, 1.4)}
                                strokeDasharray="3 4"
                                strokeLinecap="round"
                            />
                        ))}

                        {lines.map((line) => {
                            const color = getLineColor(line.count);
                            return (
                                <Marker
                                    key={line.country}
                                    coordinates={line.to}
                                    onMouseEnter={() =>
                                        setHovered({ name: line.country, count: line.count })
                                    }
                                    onMouseLeave={() => setHovered(null)}
                                >
                                    <circle
                                        r={6 + Math.min(line.count * 0.25, 5)}
                                        fill={color}
                                        fillOpacity={0.2}
                                    />
                                    <circle r={3.2} fill={color} stroke="#ffffff" strokeWidth={0.8} />
                                </Marker>
                            );
                        })}

                        {userCoords && (
                            <Marker
                                coordinates={userCoords}
                                onMouseEnter={() =>
                                    setHovered({
                                        name: `${MOCK_USER.country} (You)`,
                                        count: MOCK_FILMS.length,
                                    })
                                }
                                onMouseLeave={() => setHovered(null)}
                            >
                                <circle r={9} fill="rgba(184, 172, 255, 0.22)" />
                                <circle
                                    r={4}
                                    fill="#b8acff"
                                    stroke="#ffffff"
                                    strokeWidth={1.2}
                                />
                            </Marker>
                        )}
                    </ZoomableGroup>
                </ComposableMap>

                {hovered && (
                    <div className={styles.tooltip}>
                        <span className={styles.tooltipCountry}>{hovered.name}</span>
                        <span className={styles.tooltipCount}>{hovered.count} films</span>
                    </div>
                )}
            </div>

            <div className={styles.statsRow}>
                {topCountries.map((item) => (
                    <div key={item.country} className={styles.statItem}>
                        <span className={styles.statLabel}>{item.country}</span>
                        <span
                            className={styles.statValue}
                            style={{ color: getLineColor(item.count) }}
                        >
        {item.count}
      </span>
                    </div>
                ))}
                <div className={styles.statItem}>
                    <span className={styles.statLabel}>Other</span>
                    <span className={styles.statValueMuted}>{otherCount}</span>
                </div>
            </div>
        </article>
    );
}