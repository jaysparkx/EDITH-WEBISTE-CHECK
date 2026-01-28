'use client';

export function LeftPanel() {
    return (
        <div className="w-64 p-4 space-y-4">
            {/* ECO Alignment Card */}
            <div className="bg-card rounded-lg p-4 border border-card-border">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-text-primary uppercase tracking-wide">ECO Alignment</h3>
                    <span className="text-[10px] text-text-muted">ⓘ</span>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-[#d4cfc7] rounded-full overflow-hidden">
                            <div className="h-full bg-text-secondary" style={{ width: '75%' }}></div>
                        </div>
                        <span className="text-xs font-medium text-text-primary">75%</span>
                    </div>

                    <div className="text-[10px] text-text-secondary leading-relaxed">
                        Your portfolio is aligned with sustainable practices. Continue supporting eco-friendly initiatives.
                    </div>

                    <button className="w-full py-2 px-3 bg-text-secondary hover:bg-text-primary text-white text-[10px] font-medium rounded transition-colors uppercase tracking-wide">
                        View Details
                    </button>
                </div>
            </div>

            {/* Additional Info Card */}
            <div className="bg-card rounded-lg p-4 border border-card-border">
                <h4 className="text-[10px] font-bold text-text-primary uppercase tracking-wide mb-2">Quick Stats</h4>
                <div className="space-y-2 text-[10px]">
                    <div className="flex justify-between">
                        <span className="text-text-secondary">Total Deposits</span>
                        <span className="text-text-primary font-medium">$0.00</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-text-secondary">Active Loans</span>
                        <span className="text-text-primary font-medium">0</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
