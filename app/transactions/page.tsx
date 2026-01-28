'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { ConnectWalletButton } from '@/components/connect-wallet-button';
import { ArrowUpRight, ArrowDownLeft, TrendingUp } from 'lucide-react';

type TabType = 'investment' | 'distribution';

interface InvestmentLog {
    id: string;
    date: string;
    action: 'Buy' | 'Sell';
    asset: string;
    amount: string;
    address: string;
}

interface DistributionLog {
    id: string;
    date: string;
    type: 'Yield' | 'Claim';
    asset: string;
    amount: string;
    status: 'Completed' | 'Pending';
}

const investmentLogs: InvestmentLog[] = [
    {
        id: '1',
        date: '2024-01-28 14:30',
        action: 'Buy',
        asset: 'H100 SXM GPU Cluster',
        amount: '$5,000',
        address: '0x742d...4e89',
    },
    {
        id: '2',
        date: '2024-01-27 09:15',
        action: 'Buy',
        asset: 'NVIDIA B200s',
        amount: '$2,500',
        address: '0x742d...4e89',
    },
    {
        id: '3',
        date: '2024-01-25 16:45',
        action: 'Sell',
        asset: 'RTX 6000s',
        amount: '$1,200',
        address: '0x742d...4e89',
    },
    {
        id: '4',
        date: '2024-01-23 11:20',
        action: 'Buy',
        asset: 'H100 NVL GPU Cluster',
        amount: '$8,500',
        address: '0x742d...4e89',
    },
    {
        id: '5',
        date: '2024-01-20 13:00',
        action: 'Buy',
        asset: 'NVIDIA B300s',
        amount: '$3,750',
        address: '0x742d...4e89',
    },
];

const distributionLogs: DistributionLog[] = [
    {
        id: '1',
        date: '2024-01-28 00:00',
        type: 'Yield',
        asset: 'H100 SXM GPU Cluster',
        amount: '$125.50',
        status: 'Completed',
    },
    {
        id: '2',
        date: '2024-01-27 00:00',
        type: 'Yield',
        asset: 'H100 NVL GPU Cluster',
        amount: '$215.30',
        status: 'Completed',
    },
    {
        id: '3',
        date: '2024-01-26 10:30',
        type: 'Claim',
        asset: 'NVIDIA B200s',
        amount: '$450.00',
        status: 'Completed',
    },
    {
        id: '4',
        date: '2024-01-25 00:00',
        type: 'Yield',
        asset: 'H100 SXM GPU Cluster',
        amount: '$128.75',
        status: 'Completed',
    },
    {
        id: '5',
        date: '2024-01-24 00:00',
        type: 'Yield',
        asset: 'NVIDIA B300s',
        amount: '$95.20',
        status: 'Pending',
    },
];

export default function TransactionsPage() {
    const [activeTab, setActiveTab] = useState<TabType>('investment');

    return (
        <div className="flex h-screen bg-background font-sans text-foreground overflow-hidden">
            <Sidebar />

            <div className="flex-1 flex justify-center overflow-hidden">
                <main className="max-w-7xl overflow-auto p-8 w-full">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-text-primary">Transactions</h1>
                            <p className="text-sm text-text-secondary mt-1">
                                View your investment and distribution history
                            </p>
                        </div>
                        <ConnectWalletButton />
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-2 mb-6 bg-card rounded-lg p-1 border border-border w-fit">
                        <button
                            onClick={() => setActiveTab('investment')}
                            className={`px-6 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'investment'
                                    ? 'bg-[#d4cfc7] text-text-primary border border-[#b8b3ab]'
                                    : 'text-text-secondary hover:text-text-primary'
                                }`}
                        >
                            Investment Log
                        </button>
                        <button
                            onClick={() => setActiveTab('distribution')}
                            className={`px-6 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'distribution'
                                    ? 'bg-[#d4cfc7] text-text-primary border border-[#b8b3ab]'
                                    : 'text-text-secondary hover:text-text-primary'
                                }`}
                        >
                            Distribution Log
                        </button>
                    </div>

                    {/* Content */}
                    {activeTab === 'investment' ? (
                        <div className="bg-card rounded-lg border border-border overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-border bg-background">
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Date
                                            </th>
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Action
                                            </th>
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Asset
                                            </th>
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Amount
                                            </th>
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Address
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {investmentLogs.map((log) => (
                                            <tr
                                                key={log.id}
                                                className="border-b border-border hover:bg-background transition-colors"
                                            >
                                                <td className="py-4 px-6 text-sm text-text-secondary">
                                                    {log.date}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-2">
                                                        {log.action === 'Buy' ? (
                                                            <ArrowDownLeft className="w-4 h-4 text-accent-green" />
                                                        ) : (
                                                            <ArrowUpRight className="w-4 h-4 text-accent-blue" />
                                                        )}
                                                        <span
                                                            className={`text-sm font-medium ${log.action === 'Buy'
                                                                    ? 'text-accent-green'
                                                                    : 'text-accent-blue'
                                                                }`}
                                                        >
                                                            {log.action}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-sm text-text-primary font-medium">
                                                    {log.asset}
                                                </td>
                                                <td className="py-4 px-6 text-sm text-text-primary font-bold">
                                                    {log.amount}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <code className="text-xs text-text-secondary bg-background px-2 py-1 rounded">
                                                        {log.address}
                                                    </code>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-card rounded-lg border border-border overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-border bg-background">
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Date
                                            </th>
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Type
                                            </th>
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Asset
                                            </th>
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Amount
                                            </th>
                                            <th className="text-left py-4 px-6 text-xs font-bold text-text-secondary uppercase">
                                                Status
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {distributionLogs.map((log) => (
                                            <tr
                                                key={log.id}
                                                className="border-b border-border hover:bg-background transition-colors"
                                            >
                                                <td className="py-4 px-6 text-sm text-text-secondary">
                                                    {log.date}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-2">
                                                        <TrendingUp className="w-4 h-4 text-accent-green" />
                                                        <span className="text-sm font-medium text-text-primary">
                                                            {log.type}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-sm text-text-primary font-medium">
                                                    {log.asset}
                                                </td>
                                                <td className="py-4 px-6 text-sm text-accent-green font-bold">
                                                    {log.amount}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <span
                                                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${log.status === 'Completed'
                                                                ? 'bg-accent-green/10 text-accent-green'
                                                                : 'bg-accent-blue/10 text-accent-blue'
                                                            }`}
                                                    >
                                                        {log.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
