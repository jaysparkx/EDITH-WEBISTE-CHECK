'use client';

interface MetricCardProps {
    title: string;
    value: string;
    children: React.ReactNode;
    headerAction?: React.ReactNode;
}

export function MetricCard({ title, value, children, headerAction }: MetricCardProps) {
    return (
        <div className="bg-card rounded-lg border border-card-border shadow-sm p-5 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-text-secondary text-xs font-semibold mb-1 flex items-center gap-1 uppercase tracking-wide">
                        {title}
                        <span className="cursor-help text-text-muted">ⓘ</span>
                    </h3>
                    <div className="text-2xl font-bold text-text-primary tracking-tight">{value}</div>
                </div>
                {headerAction}
            </div>
            <div className="flex-1 min-h-0 w-full">
                {children}
            </div>
        </div>
    );
}
