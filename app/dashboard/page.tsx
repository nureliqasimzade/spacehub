import { Suspense } from "react";
import CacheInfo from "@/components/CacheInfo";
import Panel from "@/components/Panel";
import Skeleton from "@/components/Skeleton";

const errorButtons = [
    { title: "Missions error", value: "missions" },
    { title: "Crew error", value: "crew" },
    { title: "Statistics error", value: "statistics" },
    { title: "No error", value: "" },
];

export default function DashboardPage() {
    return (
        <div className="grid gap-6 lg:grid-cols-2">
            <Panel title="Cache">
                <Suspense fallback={<Skeleton count={1} type="row" />}>
                    <CacheInfo />
                </Suspense>
            </Panel>

            <Panel title="Error Test">
                <p className="mb-4 text-sm text-muted">
                    Break one section and check that the other two still work.
                </p>

                <form action="/dashboard" method="GET" className="flex flex-wrap gap-2">
                    {errorButtons.map(button => (
                        <button
                            key={button.title}
                            name="error"
                            value={button.value}
                            className="rounded-lg border border-line px-3 py-2 text-sm hover:border-primary"
                        >
                            {button.title}
                        </button>
                    ))}
                </form>
            </Panel>
        </div>
    );
}
