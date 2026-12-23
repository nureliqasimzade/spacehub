import {
    getAstronauts,
    getMissions,
    getSatellites,
} from "@/services/spaceService";

export default async function Statistics() {
    const [{ missions }, { astronauts }, { satellites }] = await Promise.all([
        getMissions(),
        getAstronauts(),
        getSatellites(),
    ]);

    const items = [
        { title: "Missions", value: missions.length },
        {
            title: "Active Missions",
            value: missions.filter(mission => mission.status === "Active").length,
        },
        { title: "Astronauts", value: astronauts.length },
        {
            title: "Active Satellites",
            value: satellites.filter(satellite => satellite.status === "Active").length,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {items.map(item => (
                <div
                    key={item.title}
                    className="rounded-2xl border border-line bg-panel p-5"
                >
                    <p className="text-3xl font-bold text-primary">{item.value}</p>
                    <p className="mt-1 text-sm text-muted">{item.title}</p>
                </div>
            ))}
        </div>
    );
}
