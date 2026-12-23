import Badge from "@/components/Badge";
import Panel from "@/components/Panel";
import ProgressBar from "@/components/ProgressBar";
import TimeLabel from "@/components/TimeLabel";
import { delay } from "@/lib/delay";
import { getMissions } from "@/services/spaceService";

interface PageProps {
    searchParams: Promise<{ error?: string }>;
}

export default async function MissionsSlot({ searchParams }: PageProps) {
    const { error } = await searchParams;

    await delay(1000);

    if (error === "missions") {
        throw new Error("Mock missions error");
    }

    const { missions } = await getMissions();
    const activeMissions = missions.filter(mission => mission.status === "Active");

    return (
        <Panel title="Active Missions">
            <div className="mb-4 space-y-4">
                {activeMissions.map(mission => (
                    <div key={mission.id} className="rounded-xl border border-line bg-panel p-4">
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <p className="font-semibold">{mission.name}</p>
                            <Badge status={mission.status} />
                        </div>

                        <ProgressBar value={mission.progress} />
                    </div>
                ))}
            </div>

            <TimeLabel label="Slot loaded at" time={new Date().toISOString()} />
        </Panel>
    );
}
