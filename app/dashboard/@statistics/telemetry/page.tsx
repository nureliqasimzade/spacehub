import { connection } from "next/server";
import Panel from "@/components/Panel";
import TelemetryCards from "@/components/TelemetryCards";
import { delay } from "@/lib/delay";
import { getTelemetry } from "@/services/spaceService";

export default async function TelemetrySlot() {
    await connection();
    await delay(1500);

    const data = await getTelemetry();

    return (
        <Panel title="Telemetry">
            <TelemetryCards data={data} />
        </Panel>
    );
}
