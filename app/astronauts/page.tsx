import AstronautCard from "@/components/AstronautCard";
import Container from "@/components/Container";
import TimeLabel from "@/components/TimeLabel";
import { getAstronauts } from "@/services/spaceService";

export default async function AstronautsPage() {
    const { astronauts, cachedAt } = await getAstronauts();

    return (
        <Container className="py-12">
            <h1 className="text-4xl font-bold">Astronauts</h1>

            <div className="my-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-muted">{astronauts.length} people in our team</p>
                <TimeLabel label="Profiles cached at" time={cachedAt} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {astronauts.map(astronaut => (
                    <AstronautCard key={astronaut.id} astronaut={astronaut} />
                ))}
            </div>
        </Container>
    );
}
