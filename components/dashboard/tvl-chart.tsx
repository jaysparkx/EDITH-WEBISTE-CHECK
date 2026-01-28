'use client';

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { date: '12 May', value: 100 },
    { date: '12 Jun', value: 120 },
    { date: '12 Jul', value: 300 },
    { date: '01 Aug', value: 450 },
    { date: '01 Sep', value: 500 },
    { date: '01 Oct', value: 480 },
    { date: '01 Nov', value: 600 },
    { date: '22 Dec', value: 620 },
    { date: '27 Jan', value: 656 },
];

export function TVLChart() {
    return (
        <div className="h-full w-full flex flex-col">
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorTVL" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#c4bdb5" stopOpacity={0.3} />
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
                        <YAxis
                            hide={true}
                            domain={['dataMin', 'dataMax']}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgb(0 0 0 / 0.1)', backgroundColor: '#ebe8e3' }}
                            labelStyle={{ color: '#78716c', fontSize: '11px' }}
                        />
                        <Area
                            type="stepAfter"
                            dataKey="value"
                            stroke="#a8a29e"
                            strokeWidth={1.5}
                            fill="url(#colorTVL)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Controls Section */}
            <div className="mt-3 pt-2 border-t border-card-border space-y-2">
                {/* Time Range Selector */}
                <div className="flex gap-2 text-[9px] font-medium text-text-muted">
                    <button className="hover:text-text-secondary transition-colors">1W</button>
                    <button className="hover:text-text-secondary transition-colors">1M</button>
                    <button className="hover:text-text-secondary transition-colors">3M</button>
                    <button className="hover:text-text-secondary transition-colors">1Y</button>
                    <button className="text-text-primary bg-[#d4cfc7] px-2 py-0.5 rounded">ALL</button>
                </div>

                {/* Legend */}
                <div className="flex gap-4 text-[9px] text-text-muted">
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-0.5 bg-text-secondary"></div>
                        <span>Total TVL</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-0.5 bg-text-muted"></div>
                        <span>USDaI</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
