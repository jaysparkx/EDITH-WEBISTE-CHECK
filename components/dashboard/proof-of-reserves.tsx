'use client';

import { ArrowRight } from 'lucide-react';

const reserves = [
    { name: 'UST-Bills', icon: '🌀', apy: '3.0%', amt: '$656.6M', share: '99.6%' },
    { name: 'NVIDIA H200s', icon: '💾', apy: '15.0%', amt: '$90K', share: '0.1%' },
    { name: 'RTX 5090s', icon: '🎮', apy: '15.0%', amt: '$80K', share: '0.1%' },
];

export function ProofOfReserves() {
    return (
        <div className="bg-card rounded-lg border border-card-border shadow-sm p-5">
            <h3 className="text-sm font-bold text-text-primary mb-1">Proof of Reserves</h3>
            <p className="text-xs text-text-secondary mb-5">Summary of collateral and loans powering sUSDai yield.</p>

            <div className="w-full">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr] text-[9px] font-bold text-text-muted uppercase tracking-wider mb-2 px-2">
                    <div>Reserves</div>
                    <div className="text-right">APY</div>
                    <div className="text-right">Amt</div>
                    <div className="text-right">Share</div>
                </div>

                <div className="space-y-0.5">
                    {reserves.map((item) => (
                        <div key={item.name} className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center text-xs font-medium py-2.5 px-2 hover:bg-[#e0dcd6] rounded transition-colors border-b border-[#e0dcd6] last:border-0 cursor-pointer group">
                            <div className="flex items-center gap-2 text-text-primary group-hover:text-black">
                                <span className="w-5 h-5 rounded-full bg-[#e0dcd6] flex items-center justify-center text-[10px]">{item.icon}</span>
                                <span>{item.name}</span>
                                <ArrowRight className="w-3 h-3 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="text-right text-text-secondary">{item.apy}</div>
                            <div className="text-right text-text-secondary">{item.amt}</div>
                            <div className="text-right text-text-secondary">{item.share}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-3 pt-2 border-t border-[#e0dcd6]">
                    <button className="text-[10px] font-bold text-text-secondary hover:text-text-primary flex items-center gap-1 uppercase tracking-wide">
                        See All Reserves
                        <ArrowRight className="w-3 h-3" />
                    </button>
                </div>
            </div>
        </div>
    );
}
