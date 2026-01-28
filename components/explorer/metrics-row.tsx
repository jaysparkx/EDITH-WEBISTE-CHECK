export function MetricsRow() {
    const metrics = [
        { label: 'Total Assets Locked', value: '20' },
        { label: 'Total TVL Balance', value: '$8.5K' },
        { label: 'Active Stablecoin Users', value: '89' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {metrics.map((metric) => (
                <div key={metric.label} className="bg-card rounded-lg p-4 border border-border">
                    <p className="text-xs text-text-secondary mb-1">{metric.label}</p>
                    <p className="text-xl font-bold text-text-primary">{metric.value}</p>
                </div>
            ))}
        </div>
    );
}
