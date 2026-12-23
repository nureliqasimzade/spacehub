const colors: Record<string, string> = {
    Active: "bg-emerald-400/15 text-emerald-300",
    Upcoming: "bg-amber-400/15 text-amber-300",
    Completed: "bg-blue-400/15 text-blue-300",
    Maintenance: "bg-amber-400/15 text-amber-300",
    Inactive: "bg-red-400/15 text-red-300",
    "In Space": "bg-cyan-400/15 text-cyan-300",
    "On Earth": "bg-slate-400/15 text-slate-300",
};

interface BadgeProps {
    status: string;
}

export default function Badge({ status }: BadgeProps) {
    return (
        <span
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1
                        text-xs font-semibold ${colors[status]}`}
        >
            <span className="h-2 w-2 rounded-full bg-current" />
            {status}
        </span>
    );
}
