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

const GEO_URL =
    "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const POSTER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsbU9jbXtHuhyJIK8FLBq9KdxZc1sYD_WVwjSUk1zNIDFrTXFYE81B2P3cvSxWjU2BemjP_kh3k_x4D-sV7eMbyJL1_2pye4gtNR1XfuZk0XEf8Et415lWWT0s1glBJUA0Nf3hQ9ZtjnBHMwyuMohzJX3rXZ0yo8kyE5W_vqp6dNDJSs6o4BlkqxLJa8cPAheHE7Ofu8t8XE70zHP0k16gHadp27Mu4luxqiqO9bDl";

const MOCK_USER: { country: Country } = {
    country: "Russia",
};

const MOCK_FILMS: Film[] = [
    {
        id: "oppenheimer",
        title: "Oppenheimer",
        author: "Christopher Nolan",
        date: new Date("2023-07-21"),
        duration: 180,
        postUrl: POSTER_URL,
        rating: 8.9,
        camera: "70mm IMAX",
        genre: "Biography",
        country: "United States",
    },
    {
        id: "blade-runner-2049",
        title: "Blade Runner 2049",
        author: "Denis Villeneuve",
        date: new Date("2017-10-06"),
        duration: 164,
        postUrl: POSTER_URL,
        rating: 8.0,
        camera: "Anamorphic",
        genre: "Sci-Fi",
        country: "United States",
    },
    {
        id: "poor-things",
        title: "Poor Things",
        author: "Yorgos Lanthimos",
        date: new Date("2023-12-08"),
        duration: 141,
        postUrl: POSTER_URL,
        rating: 7.9,
        camera: "35mm Film",
        genre: "Drama",
        country: "United Kingdom",
    },
    {
        id: "past-lives",
        title: "Past Lives",
        author: "Celine Song",
        date: new Date("2023-06-02"),
        duration: 106,
        postUrl: POSTER_URL,
        rating: 8.0,
        camera: "35mm Film",
        genre: "Romance",
        country: "South Korea",
    },
    {
        id: "the-zone-of-interest",
        title: "The Zone of Interest",
        author: "Jonathan Glazer",
        date: new Date("2023-12-15"),
        duration: 105,
        postUrl: POSTER_URL,
        rating: 7.8,
        camera: "Digital 4K",
        genre: "Drama",
        country: "United Kingdom",
    },
    {
        id: "anatomy-of-a-fall",
        title: "Anatomy of a Fall",
        author: "Justine Triet",
        date: new Date("2023-08-23"),
        duration: 151,
        postUrl: POSTER_URL,
        rating: 7.7,
        camera: "Digital 4K",
        genre: "Thriller",
        country: "France",
    },
    {
        id: "challengers",
        title: "Challengers",
        author: "Luca Guadagnino",
        date: new Date("2024-04-26"),
        duration: 131,
        postUrl: POSTER_URL,
        rating: 7.6,
        camera: "35mm Film",
        genre: "Drama",
        country: "Italy",
    },
    {
        id: "the-boy-and-the-heron",
        title: "The Boy and the Heron",
        author: "Hayao Miyazaki",
        date: new Date("2023-07-14"),
        duration: 124,
        postUrl: POSTER_URL,
        rating: 8.4,
        camera: "35mm Film",
        genre: "Animation",
        country: "Japan",
    },
];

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