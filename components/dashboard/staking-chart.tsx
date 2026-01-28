'use client';

import { ComposedChart, Line, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { date: '12 Sep', apy: 12, ratio: 40 },
    { date: '04 Oct', apy: 14, ratio: 45 },
    { date: '29 Oct', apy: 10, ratio: 42 },
    { date: '21 Nov', apy: 8, ratio: 48 },
    { date: '12 Dec', apy: 7, ratio: 52 },
    { date: '03 Jan', apy: 6.8, ratio: 55 },
    { date: '27 Jan', apy: 6.87, ratio: 54 },
];

export function StakingChart() {
    return (
        <div className="h-full w-full flex flex-col">
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data}>
                        <defs>
                            <linearGradient id="colorRatio" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#c4bdb5" stopOpacity={0.25} />
                                <stop offset="95%" stopColor="#c4bdb5" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 9, fill: '#a8a29e' }}
                            interval="preserveStartEnd"
                        />
                        <YAxis yAxisId="left" hide={true} domain={[0, 20]} />
                        <YAxis yAxisId="right" orientation="right" hide={true} domain={[0, 100]} />

                        <Tooltip
                            contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgb(0 0 0 / 0.1)', backgroundColor: '#ebe8e3' }}
                            labelStyle={{ color: '#78716c', fontSize: '11px' }}
                        />

                        <Area
                            yAxisId="right"
                            type="stepAfter"
                            dataKey="ratio"
                            fill="url(#colorRatio)"
                            stroke="none"
                        />

                        <Line
                            yAxisId="left"
                            type="stepAfter"
                            dataKey="apy"
                            stroke="#b8860b"
                            strokeWidth={1.5}
                            dot={false}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>

            {/* Controls Section */}
            <div className="mt-3 pt-2 border-t border-card-border space-y-2">
                {/* Time Range Selector */}
                <div className="flex gap-2 text-[9px] font-medium text-text-muted">
                    <button className="hover:text-text-secondary transition-colors">1M</button>
                    <button className="hover:text-text-secondary transition-colors">3M</button>
                    <button className="hover:text-text-secondary transition-colors">1Y</button>
                    <button className="text-text-primary bg-[#d4cfc7] px-2 py-0.5 rounded">ALL</button>
                </div>

                {/* Legend */}
                <div className="flex gap-4 text-[9px] text-text-muted">
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-0.5 bg-[#b8860b]"></div>
                        <span>Staking APY</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-0.5 bg-text-secondary"></div>
                        <span>Staking Ratio</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
