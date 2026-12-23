import type { ReactNode } from "react";

interface PanelProps {
    title: string;
    children: ReactNode;
}

export default function Panel({ title, children }: PanelProps) {
    return (
        <section className="h-full rounded-2xl border border-line bg-panel/50 p-5">
            <h2 className="mb-4 text-xl font-bold">{title}</h2>
            {children}
        </section>
    );
}
