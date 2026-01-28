export function RecentActivity() {
    const activities = [
        { name: 'Staked USDT', description: '1,234 USDT staked to pool #3', change: '+250 USDT', positive: true },
        { name: 'Yield Earned', description: 'Earned from staking rewards', change: '+4.2 USDT', positive: true },
        { name: 'USDC Cluster Added', description: 'New liquidity pool created', change: '+1,000 USDC', positive: true },
        { name: 'Vault on Proposal', description: 'Governance vote in progress', change: '', positive: null },
    ];

    return (
        <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-sm font-medium text-text-secondary mb-4">Recent Activity</h3>

            <div className="space-y-4">
                {activities.map((activity, index) => (
                    <div key={index} className="flex items-start justify-between">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-text-primary">{activity.name}</p>
                            <p className="text-xs text-text-secondary mt-0.5">{activity.description}</p>
                        </div>
                        {activity.change && (
                            <span className={`text-xs font-medium ${activity.positive ? 'text-accent-green' : 'text-red-600'}`}>
                                {activity.change}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
