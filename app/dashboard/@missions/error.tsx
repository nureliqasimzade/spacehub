"use client";

import SlotError from "@/components/SlotError";

interface ErrorProps {
    error: Error;
    retry: () => void;
}

export default function MissionsError({ retry }: ErrorProps) {
    return <SlotError title="Active Missions" retry={retry} />;
}
