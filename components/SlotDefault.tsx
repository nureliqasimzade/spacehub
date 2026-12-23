import Panel from "./Panel";

interface SlotDefaultProps {
    title: string;
    text: string;
}

export default function SlotDefault({ title, text }: SlotDefaultProps) {
    return (
        <Panel title={title}>
            <div className="rounded-xl border border-dashed border-primary/50 p-5">
                <p className="font-semibold text-primary">default.tsx</p>
                <p className="mt-2 text-sm text-muted">{text}</p>
            </div>
        </Panel>
    );
}
