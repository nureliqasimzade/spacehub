import { connection } from "next/server";
import { delay } from "@/lib/delay";
import { getMissions } from "@/services/spaceService";
import MissionCard from "./MissionCard";

interface RelatedMissionsProps {
    id: number;
    status: string;
}

export default async function RelatedMissions({ id, status }: RelatedMissionsProps) {
    await connection();
    await delay(4000);

    const { missions } = await getMissions();

    const relatedMissions = missions
        .filter(mission => mission.status === status && mission.id !== id)
        .slice(0, 3);

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedMissions.map(mission => (
                <MissionCard key={mission.id} mission={mission} />
            ))}
        </div>
    );
}
