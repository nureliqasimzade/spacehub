import { connection } from "next/server";
import { delay } from "@/lib/delay";
import { getSatellites } from "@/services/spaceService";
import SatelliteCard from "./SatelliteCard";

export default async function SatelliteInfo() {
    await connection();
    await delay(4000);

    const { satellites } = await getSatellites();

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {satellites.slice(0, 3).map(satellite => (
                <SatelliteCard key={satellite.id} satellite={satellite} />
            ))}
        </div>
    );
}
