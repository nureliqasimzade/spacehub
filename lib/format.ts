export function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Baku",
    });
}

export function formatTime(date: string) {
    return new Date(date).toLocaleTimeString("en-GB", {
        timeZone: "Asia/Baku",
    });
}
