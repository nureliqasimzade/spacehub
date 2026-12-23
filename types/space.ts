export type MissionStatus = "Active" | "Upcoming" | "Completed";

export interface MissionUpdate {
    date: string;
    text: string;
}

export interface Mission {
    id: number;
    name: string;
    description: string;
    date: string;
    destination: string;
    status: MissionStatus;
    progress: number;
    spacecraft: string;
    image: string;
    crewIds: number[];
    stages: string[];
    updates: MissionUpdate[];
}

export interface Astronaut {
    id: number;
    name: string;
    country: string;
    role: string;
    status: "In Space" | "On Earth";
    missionsCount: number;
}

export interface Satellite {
    id: number;
    name: string;
    country: string;
    orbit: string;
    status: "Active" | "Inactive" | "Maintenance";
    signal: number;
}

export interface TelemetryData {
    temperature: number;
    speed: number;
    signal: number;
    energy: number;
    time: string;
}
