import { connection } from "next/server";
import { delay } from "@/lib/delay";
import { getAstronauts } from "@/services/spaceService";
import AstronautCard from "./AstronautCard";

interface MissionCrewProps {
    crewIds: number[];
}

export default async function MissionCrew({ crewIds }: MissionCrewProps) {
    await connection();
    await delay(1500);

    const { astronauts } = await getAstronauts();
    const crew = astronauts.filter(astronaut => crewIds.includes(astronaut.id));

    if (crew.length === 0) {
        return <p className="text-muted">This mission has no crew. It is controlled from Earth.</p>;
    }

    return (
        <div className="space-y-4">
            {crew.map(astronaut => (
                <AstronautCard key={astronaut.id} astronaut={astronaut} />
            ))}
        </div>
    );
}
