"use client";

import SlotError from "@/components/SlotError";

interface ErrorProps {
    error: Error;
    retry: () => void;
}

export default function StatisticsError({ retry }: ErrorProps) {
    return <SlotError title="Statistics" retry={retry} />;
}
