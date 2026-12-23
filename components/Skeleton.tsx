interface SkeletonProps {
    count?: number;
    type?: "card" | "row" | "box";
}

const grids = {
    card: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
    row: "space-y-3",
    box: "grid grid-cols-2 gap-4 lg:grid-cols-4",
};

const heights = {
    card: "h-72",
    row: "h-20",
    box: "h-28",
};

export default function Skeleton({ count = 3, type = "card" }: SkeletonProps) {
    return (
        <div className={`animate-pulse ${grids[type]}`}>
            {Array.from({ length: count }, (_, index) => (
                <div
                    key={index}
                    className={`rounded-2xl border border-line bg-panel ${heights[type]}`}
                />
            ))}
        </div>
    );
}
