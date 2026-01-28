'use client';

const ratios = [
    { label: 'USDa Reserve Ratio', value: '100%', sub: '' },
    { label: 'USDa Staking Ratio', value: '49%', sub: '' },
    { label: 'Global Utilization', value: '0.0%', sub: '> 85%' },
];

export function KeyRatios() {
    return (
        <div className="bg-card rounded-lg border border-card-border shadow-sm p-5">
            <h3 className="text-sm font-bold text-text-primary mb-6">Key Ratios</h3>

            <div className="grid grid-cols-3 gap-6 h-40 items-end">
                {ratios.map((ratio) => (
                    <div key={ratio.label} className="flex flex-col items-center group cursor-pointer">
                        <div className="relative w-14 bg-[#e0dcd6] rounded-md flex items-end justify-center mb-3 overflow-hidden group-hover:bg-[#d4cfc7] transition-colors" style={{ height: '100px' }}>
                            <div
                                className="w-full bg-text-secondary transition-all duration-1000 ease-out"
                                style={{ height: ratio.value }}
                            ></div>
                            <div className="absolute top-2 text-[10px] font-bold text-text-primary">{ratio.value}</div>
                        </div>
                        <div className="text-[9px] text-text-secondary font-semibold text-center uppercase tracking-wide leading-tight">
                            {ratio.label}
                        </div>
                        {ratio.sub && (
                            <div className="text-[9px] text-text-muted mt-1">{ratio.sub}</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
