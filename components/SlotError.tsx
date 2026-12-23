import Panel from "./Panel";

interface SlotErrorProps {
    title: string;
    retry: () => void;
}

export default function SlotError({ title, retry }: SlotErrorProps) {
    return (
        <Panel title={title}>
            <div className="rounded-xl border border-red-400/40 bg-red-400/10 p-5">
                <p className="font-semibold text-red-300">This section could not be loaded.</p>
                <p className="my-3 text-sm text-muted">Other sections are still working.</p>

                <button
                    onClick={() => retry()}
                    className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-300 hover:bg-red-400/20"
                >
                    Try Again
                </button>
            </div>
        </Panel>
    );
}
