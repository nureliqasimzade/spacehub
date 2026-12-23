import type { TelemetryData } from "@/types/space";
import TimeLabel from "./TimeLabel";

interface TelemetryCardsProps {
    data: TelemetryData;
}

export default function TelemetryCards({ data }: TelemetryCardsProps) {
    const items = [
        { title: "Temperature", value: `${data.temperature} °C` },
        { title: "Speed", value: `${data.speed} km/h` },
        { title: "Signal", value: `${data.signal}%` },
        { title: "Energy", value: `${data.energy}%` },
    ];

    return (
        <div>
            <div className="mb-3 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {items.map(item => (
                    <div
                        key={item.title}
                        className="rounded-2xl border border-line bg-panel p-5"
                    >
                        <p className="text-sm text-muted">{item.title}</p>
                        <p className="mt-2 text-xl font-bold text-primary sm:text-2xl">
                            {item.value}
                        </p>
                    </div>
                ))}
            </div>

            <TimeLabel label="Live data, not cached" time={data.time} />
        </div>
    );
}
