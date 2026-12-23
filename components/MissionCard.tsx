import Image from "next/image";
import Link from "next/link";
import type { Mission } from "@/types/space";
import { formatDate } from "@/lib/format";
import Badge from "./Badge";
import ProgressBar from "./ProgressBar";

interface MissionCardProps {
    mission: Mission;
}

export default function MissionCard({ mission }: MissionCardProps) {
    return (
        <article className="overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-primary">
            <Image
                src={mission.image}
                alt={mission.name}
                width={800}
                height={500}
                className="h-44 w-full object-cover"
            />

            <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold">{mission.name}</h3>
                    <Badge status={mission.status} />
                </div>

                <div className="my-4 space-y-1 text-sm text-muted">
                    <p>📅 {formatDate(mission.date)}</p>
                    <p>📍 {mission.destination}</p>
                </div>

                <ProgressBar value={mission.progress} />

                <Link
                    href={`/missions/${mission.id}`}
                    className="mt-5 block rounded-lg bg-secondary px-4 py-2 text-center font-semibold text-white transition hover:bg-blue-600"
                >
                    View Details
                </Link>
            </div>
        </article>
    );
}
