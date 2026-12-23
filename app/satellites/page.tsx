import Container from "@/components/Container";
import SatelliteCard from "@/components/SatelliteCard";
import TimeLabel from "@/components/TimeLabel";
import { getSatellites } from "@/services/spaceService";

export default async function SatellitesPage() {
    const { satellites, cachedAt } = await getSatellites();

    return (
        <Container className="py-12">
            <h1 className="text-4xl font-bold">Satellites</h1>

            <div className="my-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-muted">{satellites.length} satellites in the list</p>
                <TimeLabel label="List cached at" time={cachedAt} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {satellites.map(satellite => (
                    <SatelliteCard key={satellite.id} satellite={satellite} />
                ))}
            </div>
        </Container>
    );
}
