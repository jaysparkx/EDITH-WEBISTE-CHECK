'use client';

interface PresaleCardProps {
    id: string;
    name: string;
    amount: string;
    location: string;
    stage: number;
    progress: number;
    onClick: () => void;
}

export function PresaleCard({ name, amount, location, stage, progress, onClick }: PresaleCardProps) {
    return (
        <div className="bg-card rounded-lg p-6 border border-border hover:border-[#b8b3ab] transition-colors">
            <div className="mb-4">
                <h3 className="text-lg font-bold text-text-primary mb-1">{name}</h3>
                <p className="text-sm text-text-secondary">{location}</p>
            </div>

            <div className="mb-4">
                <p className="text-xs text-text-secondary mb-1">Amount</p>
                <p className="text-2xl font-bold text-text-primary">{amount}</p>
            </div>

            <div className="mb-6">
                <div className="flex justify-between text-xs mb-2">
                    <span className="text-text-secondary">Stage {stage}/5</span>
                    <span className="text-text-secondary">{progress}%</span>
                </div>
                <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div
                        className="h-full bg-accent-green transition-all"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <button
                onClick={onClick}
                className="w-full py-2.5 bg-[#d4cfc7] text-text-primary rounded-lg text-sm font-medium hover:bg-[#c9c4bc] transition-colors border border-[#b8b3ab]"
            >
                View Details
            </button>
        </div>
    );
}
