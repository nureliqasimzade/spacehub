import Panel from "@/components/Panel";
import Statistics from "@/components/Statistics";
import { delay } from "@/lib/delay";

interface PageProps {
    searchParams: Promise<{ error?: string }>;
}

export default async function StatisticsSlot({ searchParams }: PageProps) {
    const { error } = await searchParams;

    await delay(3000);

    if (error === "statistics") {
        throw new Error("Mock statistics error");
    }

    return (
        <Panel title="Statistics">
            <Statistics />
        </Panel>
    );
}
