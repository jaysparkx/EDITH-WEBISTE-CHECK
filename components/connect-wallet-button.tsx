'use client';

import { Wallet } from 'lucide-react';

export function ConnectWalletButton() {
    const handleConnect = () => {
        // Placeholder for wallet connection logic
        console.log('Connect wallet clicked');
    };

    return (
        <button
            onClick={handleConnect}
            className="flex items-center gap-2 px-4 py-2 bg-[#d4cfc7] text-text-primary rounded-lg text-sm font-medium hover:bg-[#c9c4bc] transition-colors shadow-sm border border-[#b8b3ab]"
        >
            <Wallet className="w-4 h-4" />
            <span>Connect Wallet</span>
        </button>
    );
}
