import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { missions } from "@/lib/missions";
import { astronauts } from "@/lib/astronauts";
import { satellites } from "@/lib/satellites";
import { delay } from "@/lib/delay";
import type { TelemetryData } from "@/types/space";

export async function getMissions() {
    "use cache";
    cacheLife("hours");
    cacheTag("missions");

    return {
        missions: missions,
        cachedAt: new Date().toISOString(),
    };
}

export async function getMissionById(id: string) {
    const { missions } = await getMissions();

    return missions.find(mission => String(mission.id) === id);
}

export async function getAstronauts() {
    "use cache";
    cacheLife("days");
    cacheTag("astronauts");

    return {
        astronauts: astronauts,
        cachedAt: new Date().toISOString(),
    };
}

export async function getSatellites() {
    "use cache";
    cacheLife("hours");
    cacheTag("satellites");

    return {
        satellites: satellites,
        cachedAt: new Date().toISOString(),
    };
}

export async function getMissionUpdates(id: string) {
    await connection();
    await delay(3000);

    const mission = await getMissionById(id);

    return mission ? mission.updates : [];
}

export async function getTelemetry(): Promise<TelemetryData> {
    await connection();

    return {
        temperature: Math.round(18 + Math.random() * 8),
        speed: Math.round(27000 + Math.random() * 900),
        signal: Math.round(80 + Math.random() * 20),
        energy: Math.round(60 + Math.random() * 40),
        time: new Date().toISOString(),
    };
}
