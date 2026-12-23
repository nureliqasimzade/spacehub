import { connection } from "next/server";
import { delay } from "@/lib/delay";
import { getMissions } from "@/services/spaceService";
import MissionCard from "./MissionCard";

export default async function ActiveMissions() {
    await connection();
    await delay(2000);

    const { missions } = await getMissions();

    const activeMissions = missions
        .filter(mission => mission.status === "Active")
        .slice(0, 3);

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeMissions.map(mission => (
                <MissionCard key={mission.id} mission={mission} />
            ))}
        </div>
    );
}
