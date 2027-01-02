export const filmKey = {
    all: ["films"] as const,
    daily: ["daily-film"] as const,
    status: (filmId: string) => ["films", "status", filmId] as const,
};
