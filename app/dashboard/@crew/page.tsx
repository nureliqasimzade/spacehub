import Panel from "@/components/Panel";
import TimeLabel from "@/components/TimeLabel";
import { delay } from "@/lib/delay";
import { getAstronauts } from "@/services/spaceService";

interface PageProps {
    searchParams: Promise<{ error?: string }>;
}

export default async function CrewSlot({ searchParams }: PageProps) {
    const { error } = await searchParams;

    await delay(2000);

    if (error === "crew") {
        throw new Error("Mock crew error");
    }

    const { astronauts } = await getAstronauts();
    const crew = astronauts.filter(astronaut => astronaut.status === "In Space");

    return (
        <Panel title="Crew">
            <div className="mb-4 space-y-3">
                {crew.map(astronaut => (
                    <div
                        key={astronaut.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-line bg-panel p-4"
                    >
                        <div>
                            <p className="font-semibold">{astronaut.name}</p>
                            <p className="text-sm text-muted">{astronaut.country}</p>
                        </div>

                        <p className="text-right text-sm text-primary">{astronaut.role}</p>
                    </div>
                ))}
            </div>

            <TimeLabel label="Slot loaded at" time={new Date().toISOString()} />
        </Panel>
    );
}
