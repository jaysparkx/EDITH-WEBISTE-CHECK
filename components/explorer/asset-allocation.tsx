'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'USDT', value: 35 },
    { name: 'USDC', value: 25 },
    { name: 'DAI', value: 20 },
    { name: 'Others', value: 20 },
];

const COLORS = ['#57534e', '#78716c', '#a8a29e', '#d4cfc7'];

export function AssetAllocation() {
    return (
        <div className="bg-card rounded-lg p-6 border border-border">
            <div className="mb-4">
                <h3 className="text-sm font-medium text-text-secondary mb-1">Asset Allocation</h3>
                <p className="text-2xl font-bold text-text-primary">20 Assets</p>
            </div>

            <div className="h-48 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={70}
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-4 space-y-2">
                {data.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: COLORS[index] }}
                            />
                            <span className="text-text-secondary">{item.name}</span>
                        </div>
                        <span className="text-text-primary font-medium">{item.value}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
