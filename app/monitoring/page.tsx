'use client';

import { Sidebar } from '@/components/sidebar';
import { ConnectWalletButton } from '@/components/connect-wallet-button';
import { TrendingUp, DollarSign, Activity, Clock, Zap, ArrowUpRight } from 'lucide-react';

interface OwnedAsset {
    id: string;
    name: string;
    location: string;
    invested: string;
    currentValue: string;
    totalYield: string;
    apr: string;
    dailyYield: string;
    nextDistribution: string;
    status: 'Active' | 'Staked' | 'Pending';
    utilization: number;
    claimableYield: string;
}

const ownedAssets: OwnedAsset[] = [
    {
        id: '1',
        name: 'H100 SXM GPU Cluster',
        location: 'US Data Center',
        invested: '$5,000',
        currentValue: '$5,450',
        totalYield: '$450',
        apr: '18.2%',
        dailyYield: '$2.50',
        nextDistribution: '2024-01-29',
        status: 'Active',
        utilization: 91,
        claimableYield: '$125.50',
    },
    {
        id: '2',
        name: 'H100 NVL GPU Cluster',
        location: 'Australia Data Center',
        invested: '$8,500',
        currentValue: '$9,200',
        totalYield: '$700',
        apr: '16.5%',
        dailyYield: '$3.85',
        nextDistribution: '2024-01-29',
        status: 'Staked',
        utilization: 96,
        claimableYield: '$215.30',
    },
    {
        id: '3',
        name: 'NVIDIA B200s',
        location: 'France',
        invested: '$2,500',
        currentValue: '$2,625',
        totalYield: '$125',
        apr: '15.0%',
        dailyYield: '$1.03',
        nextDistribution: '2024-01-30',
        status: 'Active',
        utilization: 84,
        claimableYield: '$45.00',
    },
];

export default function MonitoringPage() {
    const totalInvested = '$16,000';
    const totalCurrentValue = '$17,275';
    const totalYield = '$1,275';
    const totalClaimable = '$385.80';
    const avgAPR = '16.6%';

    return (
        <div className="flex h-screen bg-background font-sans text-foreground overflow-hidden">
            <Sidebar />

            <div className="flex-1 flex justify-center overflow-hidden">
                <main className="max-w-7xl overflow-auto p-8 w-full">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-text-primary">Asset Monitoring</h1>
                            <p className="text-sm text-text-secondary mt-1">
                                Track and manage your owned assets
                            </p>
                        </div>
                        <ConnectWalletButton />
                    </div>

                    {/* Overview Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <div className="bg-card rounded-lg p-5 border border-border">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-xs text-text-secondary uppercase font-medium">Total Invested</p>
                                <DollarSign className="w-4 h-4 text-accent-blue" />
                            </div>
                            <p className="text-2xl font-bold text-text-primary">{totalInvested}</p>
                            <p className="text-xs text-text-secondary mt-1">Across {ownedAssets.length} assets</p>
                        </div>

                        <div className="bg-card rounded-lg p-5 border border-border">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-xs text-text-secondary uppercase font-medium">Current Value</p>
                                <TrendingUp className="w-4 h-4 text-accent-green" />
                            </div>
                            <p className="text-2xl font-bold text-text-primary">{totalCurrentValue}</p>
                            <p className="text-xs text-accent-green mt-1 flex items-center gap-1">
                                <ArrowUpRight className="w-3 h-3" />
                                +7.97% gain
                            </p>
                        </div>

                        <div className="bg-card rounded-lg p-5 border border-border">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-xs text-text-secondary uppercase font-medium">Total Yield Earned</p>
                                <Zap className="w-4 h-4 text-accent-green" />
                            </div>
                            <p className="text-2xl font-bold text-accent-green">{totalYield}</p>
                            <p className="text-xs text-text-secondary mt-1">Avg APR: {avgAPR}</p>
                        </div>

                        <div className="bg-card rounded-lg p-5 border border-border">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-xs text-text-secondary uppercase font-medium">Claimable Yield</p>
                                <Activity className="w-4 h-4 text-accent-blue" />
                            </div>
                            <p className="text-2xl font-bold text-accent-blue">{totalClaimable}</p>
                            <button className="mt-2 text-xs text-accent-blue hover:text-accent-green transition-colors font-medium">
                                Claim All →
                            </button>
                        </div>
                    </div>

                    {/* Asset Cards - Compact Table Style */}
                    <div className="bg-card rounded-lg border border-border overflow-hidden">
                        <div className="bg-background border-b border-border px-6 py-3">
                            <h2 className="text-sm font-bold text-text-primary">Your Assets</h2>
                        </div>
                        <div className="divide-y divide-border">
                            {ownedAssets.map((asset) => (
                                <div
                                    key={asset.id}
                                    className="p-6 hover:bg-background transition-colors"
                                >
                                    <div className="flex items-center justify-between gap-6">
                                        {/* Asset Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-3">
                                                <h3 className="text-base font-bold text-text-primary">{asset.name}</h3>
                                                <span className="text-xs text-text-secondary">•</span>
                                                <p className="text-sm text-text-secondary">{asset.location}</p>
                                                <span
                                                    className={`px-2 py-0.5 rounded text-xs font-medium ${asset.status === 'Active'
                                                        ? 'bg-accent-green/10 text-accent-green'
                                                        : asset.status === 'Staked'
                                                            ? 'bg-accent-blue/10 text-accent-blue'
                                                            : 'bg-text-muted/10 text-text-muted'
                                                        }`}
                                                >
                                                    {asset.status}
                                                </span>
                                            </div>

                                            {/* Metrics Row */}
                                            <div className="flex items-center gap-6 text-sm">
                                                <div>
                                                    <span className="text-text-secondary">Invested: </span>
                                                    <span className="font-bold text-text-primary">{asset.invested}</span>
                                                </div>
                                                <div>
                                                    <span className="text-text-secondary">Value: </span>
                                                    <span className="font-bold text-accent-green">{asset.currentValue}</span>
                                                </div>
                                                <div>
                                                    <span className="text-text-secondary">Yield: </span>
                                                    <span className="font-bold text-accent-green">{asset.totalYield}</span>
                                                </div>
                                                <div>
                                                    <span className="text-text-secondary">APR: </span>
                                                    <span className="font-bold text-text-primary">{asset.apr}</span>
                                                </div>
                                                <div>
                                                    <span className="text-text-secondary">Util: </span>
                                                    <span className="font-medium text-text-primary">{asset.utilization}%</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Claimable & Actions */}
                                        <div className="flex items-center gap-4">
                                            <div className="text-right">
                                                <p className="text-xs text-text-secondary mb-1">Claimable</p>
                                                <p className="text-xl font-bold text-accent-green">{asset.claimableYield}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="px-4 py-2 bg-accent-green text-white rounded-lg text-sm font-medium hover:bg-accent-green/90 transition-colors">
                                                    Claim
                                                </button>
                                                <button className="px-4 py-2 bg-[#d4cfc7] text-text-primary rounded-lg text-sm font-medium hover:bg-[#c9c4bc] transition-colors border border-[#b8b3ab]">
                                                    Reinvest
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
