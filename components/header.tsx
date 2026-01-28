'use client';

import { Wallet, Bell, ChevronDown } from 'lucide-react';

export function Header() {
    return (
        <header className="flex flex-col z-10">
            {/* Notification Banner */}
            <div className="bg-banner-bg text-[#2d5d24] text-xs font-medium py-2 px-4 text-center border-b border-[#c8e6c9]">
                <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></span>
                    Deposits are paused pending the <span className="font-bold underline cursor-pointer">PYUSD yield upgrade</span>. Read more at <span className="underline cursor-pointer">usdl.fi</span>
                </span>
            </div>

            {/* Top Bar */}
            <div className="h-16 border-b border-gray-100 bg-background flex items-center justify-between px-8">
                {/* Left: Global Stats */}
                <div className="flex items-center gap-8 text-sm">
                    <div className="flex flex-col">
                        <span className="text-stone-400 text-[10px] uppercase font-semibold tracking-wider">TVL</span>
                        <span className="font-medium text-stone-700">$656M</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-stone-400 text-[10px] uppercase font-semibold tracking-wider">APY</span>
                        <span className="font-medium text-stone-700">6.87%</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-stone-400 text-[10px] uppercase font-semibold tracking-wider">USDa APY</span>
                        <span className="font-medium text-stone-700">10.08%</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-stone-400 text-[10px] uppercase font-semibold tracking-wider">Pair Value</span>
                        <div className="flex items-center gap-1 font-medium text-stone-700">
                            <div className="w-4 h-4 rounded-full bg-stone-200 border border-stone-300"></div>
                            <span>$1.000</span>
                            <span className="text-stone-300">|</span>
                            <span>$1.006</span>
                        </div>
                    </div>
                </div>

                {/* Right: Wallet & Account */}
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 rounded-lg text-xs font-medium text-stone-700 transition-colors">
                        <div className="w-4 h-4 bg-stone-800 rounded sm:hidden md:block"></div>
                        <span>All App</span>
                        <ChevronDown className="w-3 h-3 text-stone-400" />
                    </button>

                    <button className="bg-stone-800 hover:bg-foreground text-white text-sm font-medium px-4 py-2 rounded-lg transition-all shadow-sm">
                        Connect
                    </button>
                </div>
            </div>
        </header>
    );
}
