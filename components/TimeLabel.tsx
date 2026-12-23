import { formatTime } from "@/lib/format";

interface TimeLabelProps {
    label: string;
    time: string;
}

export default function TimeLabel({ label, time }: TimeLabelProps) {
    return (
        <p className="text-xs text-muted">
            {label}: <span className="font-mono text-primary">{formatTime(time)}</span>
        </p>
    );
}
