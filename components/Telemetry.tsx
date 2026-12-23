import { connection } from "next/server";
import { delay } from "@/lib/delay";
import { getTelemetry } from "@/services/spaceService";
import TelemetryCards from "./TelemetryCards";

export default async function Telemetry() {
    await connection();
    await delay(6000);

    const data = await getTelemetry();

    return <TelemetryCards data={data} />;
}
