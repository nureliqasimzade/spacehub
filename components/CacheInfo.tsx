import { connection } from "next/server";
import { refreshMissionCache } from "@/app/actions";
import { getMissions, getTelemetry } from "@/services/spaceService";
import TimeLabel from "./TimeLabel";

export default async function CacheInfo() {
    await connection();

    const { cachedAt } = await getMissions();
    const telemetry = await getTelemetry();

    return (
        <div className="space-y-2">
            <TimeLabel label="Mission catalog (cached)" time={cachedAt} />
            <TimeLabel label="Telemetry (not cached)" time={telemetry.time} />

            <form action={refreshMissionCache}>
                <button className="mt-2 rounded-lg bg-secondary px-4 py-2 text-sm font-semibold hover:bg-blue-600">
                    Refresh mission cache
                </button>
            </form>
        </div>
    );
}
