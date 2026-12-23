"use client";

import SlotError from "@/components/SlotError";

interface ErrorProps {
    error: Error;
    retry: () => void;
}

export default function CrewError({ retry }: ErrorProps) {
    return <SlotError title="Crew" retry={retry} />;
}
