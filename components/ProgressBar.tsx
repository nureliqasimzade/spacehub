interface ProgressBarProps {
    value: number;
}

export default function ProgressBar({ value }: ProgressBarProps) {
    return (
        <div>
            <div className="mb-1 flex justify-between text-sm text-muted">
                <span>Progress</span>
                <span className="font-semibold text-white">{value}%</span>
            </div>

            <div className="h-2 rounded-full bg-line">
                <div
                    className="h-2 rounded-full bg-gradient-to-r from-secondary to-primary"
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
}
