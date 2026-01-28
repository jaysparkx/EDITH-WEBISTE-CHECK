'use client';

export function RightPanel() {
    return (
        <div className="w-80 p-4 space-y-4">
            {/* USDC Card */}
            <div className="bg-card rounded-lg p-4 border border-card-border">
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#2775ca] flex items-center justify-center">
                        <span className="text-white text-xs font-bold">$</span>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-text-primary">USDC</h3>
                        <p className="text-[10px] text-text-secondary">USD Coin</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-[11px]">
                        <span className="text-text-secondary">Price</span>
                        <span className="text-text-primary font-medium">$1.00</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                        <span className="text-text-secondary">Market Cap</span>
                        <span className="text-text-primary font-medium">$42.8B</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                        <span className="text-text-secondary">24h Volume</span>
                        <span className="text-text-primary font-medium">$5.2B</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                        <span className="text-text-secondary">Circulating Supply</span>
                        <span className="text-text-primary font-medium">42.8B USDC</span>
                    </div>
                </div>
            </div>

            {/* USDai Card */}
            <div className="bg-card rounded-lg p-4 border border-card-border">
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-text-secondary flex items-center justify-center">
                        <span className="text-white text-xs font-bold">U</span>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-text-primary">USDai</h3>
                        <p className="text-[10px] text-text-secondary">USD.ai Token</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-[11px]">
                        <span className="text-text-secondary">Price</span>
                        <span className="text-text-primary font-medium">$1.006</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                        <span className="text-text-secondary">Market Cap</span>
                        <span className="text-text-primary font-medium">$656M</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                        <span className="text-text-secondary">Total Supply</span>
                        <span className="text-text-primary font-medium">652M USDai</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                        <span className="text-text-secondary">APY</span>
                        <span className="text-accent-green font-medium">6.87%</span>
                    </div>
                </div>
            </div>

            {/* Info Banner */}
            <div className="bg-banner-bg rounded-lg p-3 border border-[#c8e6c9]">
                <p className="text-[10px] text-banner-text leading-relaxed">
                    <span className="font-bold">Note:</span> Deposits are currently paused pending the PYUSD yield upgrade.
                </p>
            </div>
        </div>
    );
}
