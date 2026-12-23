"use client";

import { use } from "react";
import { formatDate } from "@/lib/format";
import type { MissionUpdate } from "@/types/space";

interface MissionUpdatesProps {
    updatesPromise: Promise<MissionUpdate[]>;
}

export default function MissionUpdates({ updatesPromise }: MissionUpdatesProps) {
    const updates = use(updatesPromise);

    return (
        <div className="space-y-4">
            {updates.map(update => (
                <div
                    key={update.date}
                    className="rounded-2xl border border-line bg-panel p-5"
                >
                    <p className="text-sm text-primary">{formatDate(update.date)}</p>
                    <p className="mt-1">{update.text}</p>
                </div>
            ))}
        </div>
    );
}
