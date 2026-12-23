import type { Satellite } from "@/types/space";

export const satellites: Satellite[] = [
    { id: 1, name: "Caspian Eye", country: "Azerbaijan", orbit: "Low Earth Orbit", status: "Active", signal: 96 },
    { id: 2, name: "SkyLink 4", country: "USA", orbit: "Geostationary Orbit", status: "Active", signal: 91 },
    { id: 3, name: "Aurora", country: "Norway", orbit: "Polar Orbit", status: "Maintenance", signal: 48 },
    { id: 4, name: "TerraScan", country: "Germany", orbit: "Low Earth Orbit", status: "Active", signal: 88 },
    { id: 5, name: "NavStar East", country: "Japan", orbit: "Medium Earth Orbit", status: "Active", signal: 93 },
    { id: 6, name: "Old Beacon", country: "France", orbit: "Geostationary Orbit", status: "Inactive", signal: 0 },
];
