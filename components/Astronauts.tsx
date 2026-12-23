import { connection } from "next/server";
import { delay } from "@/lib/delay";
import { getAstronauts } from "@/services/spaceService";
import AstronautCard from "./AstronautCard";

export default async function Astronauts() {
    await connection();
    await delay(3000);

    const { astronauts } = await getAstronauts();

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {astronauts.slice(0, 3).map(astronaut => (
                <AstronautCard key={astronaut.id} astronaut={astronaut} />
            ))}
        </div>
    );
}
