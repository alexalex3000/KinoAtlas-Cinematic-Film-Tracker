export const view = ["grid", "list"]
export type ViewType = "grid" | "list";

export const watch = ["true", "false"]

export const DROPDOWNS = [
    {
        key: "decade",
        label: "Decade",
        value: "2020s",
        options: ["All Years", "2020s", "2010s", "2000s", "1990s", "Classic"],
        hideOnMobile: true,
    },
    {
        key: "min-rating",
        label: "Min Rating",
        value: "7.5+",
        options: ["Any", "6.5", "7.0", "7.5", "8.0", "8.5"],
        accent: true,
        hideOnMobile: true,
    },
    {
        key: "sort",
        label: "Sort",
        value: "Trending",
        options: ["Trending", "Top Rated", "Newest", "Most Popular"],
    },
];

export const GENRES = [
    {
        key: "All",
    },
    {
        key: "Sci-Fi",
    },
    {
        key: "Thriller",
    },
    {
        key: "Drama",
    },
    {
        key: "Noir",
    },
    {
        key: "Animation",
    },
    {
        key: "Horror",
    },
    {
        key: "Documentary",
    },
];
