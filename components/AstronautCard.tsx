import type { Astronaut } from "@/types/space";
import Badge from "./Badge";

interface AstronautCardProps {
    astronaut: Astronaut;
}

export default function AstronautCard({ astronaut }: AstronautCardProps) {
    return (
        <article className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-line text-2xl">
                🧑‍🚀
            </span>

            <div className="min-w-0">
                <h3 className="font-bold">{astronaut.name}</h3>
                <p className="text-sm text-primary">{astronaut.role}</p>
                <p className="mb-2 text-sm text-muted">
                    {astronaut.country} · {astronaut.missionsCount} missions
                </p>
                <Badge status={astronaut.status} />
            </div>
        </article>
    );
}
