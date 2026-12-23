import type { Satellite } from "@/types/space";
import Badge from "./Badge";

interface SatelliteCardProps {
    satellite: Satellite;
}

export default function SatelliteCard({ satellite }: SatelliteCardProps) {
    return (
        <article className="rounded-2xl border border-line bg-panel p-5">
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold">🛰️ {satellite.name}</h3>
                <Badge status={satellite.status} />
            </div>

            <div className="mt-4 space-y-1 text-sm text-muted">
                <p>Country: <span className="text-white">{satellite.country}</span></p>
                <p>Orbit: <span className="text-white">{satellite.orbit}</span></p>
                <p>Signal: <span className="text-white">{satellite.signal}%</span></p>
            </div>
        </article>
    );
}
