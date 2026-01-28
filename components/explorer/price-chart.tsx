'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { time: 'Jan', value: 8000 },
    { time: 'Feb', value: 8200 },
    { time: 'Mar', value: 8500 },
    { time: 'Apr', value: 8300 },
    { time: 'May', value: 8700 },
    { time: 'Jun', value: 8900 },
    { time: 'Jul', value: 9100 },
    { time: 'Aug', value: 9400 },
    { time: 'Sep', value: 9200 },
    { time: 'Oct', value: 9600 },
    { time: 'Nov', value: 9800 },
    { time: 'Dec', value: 8850 },
];

export function PriceChart() {
    return (
        <div className="bg-card rounded-lg p-6 border border-border h-full">
            <div className="mb-4">
                <div className="flex items-baseline gap-2">
                    <h2 className="text-2xl font-bold text-text-primary">$8.85K</h2>
                    <span className="text-sm text-accent-green">+750.00%</span>
                </div>
                <p className="text-xs text-text-secondary mt-1">TPE (Total Protocol Earnings)</p>
            </div>

            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0ddd8" />
                        <XAxis
                            dataKey="time"
                            stroke="#9c9690"
                            style={{ fontSize: '12px' }}
                        />
                        <YAxis
                            stroke="#9c9690"
                            style={{ fontSize: '12px' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#f5f3ef',
                                border: '1px solid #d4cfc7',
                                borderRadius: '8px'
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#57534e"
                            strokeWidth={2}
                            dot={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
