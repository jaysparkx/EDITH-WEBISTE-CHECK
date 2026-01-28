'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { ConnectWalletButton } from '@/components/connect-wallet-button';
import { AssetCard } from '@/components/marketplace/asset-card';
import { AssetModal } from '@/components/marketplace/asset-modal';
import { ModeToggle } from '@/components/marketplace/mode-toggle';
import { PresaleCard } from '@/components/marketplace/presale-card';
import { DealDetailsPanel } from '@/components/marketplace/deal-details-panel';

const liveAssets = [
    {
        id: '1',
        name: 'H100 SXM GPU Cluster',
        location: 'US Data Center',
        utilization: 91,
        temperature: '68°C',
        revenue: '$89.65',
    },
    {
        id: '2',
        name: 'H100 SXM GPU Cluster',
        location: 'India, IN Data Center',
        utilization: 84,
        temperature: '66°C',
        revenue: '$39.54',
    },
    {
        id: '3',
        name: 'H100 NVL GPU Cluster',
        location: 'Australia, AU Data Center',
        utilization: 96,
        temperature: '70°C',
        revenue: '$217.65',
    },
    {
        id: '4',
        name: 'H100 SXM GPU Cluster',
        location: 'US Data Center',
        utilization: 99,
        temperature: '74°C',
        revenue: '$44.85',
    },
    {
        id: '5',
        name: 'H100 NVL GPU Cluster',
        location: 'Australia, AU Data Center',
        utilization: 80,
        temperature: '65°C',
        revenue: '$54.45',
    },
    {
        id: '6',
        name: 'H100 NVL GPU Cluster',
        location: 'Australia, AU Data Center',
        utilization: 90,
        temperature: '74°C',
        revenue: '$435.25',
    },
];

const presaleAssets = [
    {
        id: 'p1',
        name: 'NVIDIA B200s',
        amount: '$2.3M',
        stage: 1,
        progress: 20,
        location: 'France',
        expectedPrincipal: '$2,315,709',
        term: '3 years',
        apr: '15.0%',
        offtake: 'On-Demand',
    },
    {
        id: 'p2',
        name: 'NVIDIA B300s',
        amount: '$24.0M',
        stage: 2,
        progress: 40,
        location: 'US Data Center',
        expectedPrincipal: '$24,000,000',
        term: '3 years',
        apr: '15.0%',
        offtake: 'Contract',
    },
    {
        id: 'p3',
        name: 'NVIDIA B300s',
        amount: '$4.1M',
        stage: 3,
        progress: 60,
        location: 'Germany',
        expectedPrincipal: '$4,100,000',
        term: '3 years',
        apr: '15.0%',
        offtake: 'On-Demand',
    },
    {
        id: 'p4',
        name: 'NVIDIA B300s',
        amount: '$44.2M',
        stage: 4,
        progress: 80,
        location: 'Singapore',
        expectedPrincipal: '$44,200,000',
        term: '3 years',
        apr: '15.0%',
        offtake: 'Contract',
    },
    {
        id: 'p5',
        name: 'NVIDIA B300s',
        amount: '$2.0M',
        stage: 2,
        progress: 40,
        location: 'UK Data Center',
        expectedPrincipal: '$2,000,000',
        term: '3 years',
        apr: '15.0%',
        offtake: 'On-Demand',
    },
    {
        id: 'p6',
        name: 'RTX 6000s',
        amount: '$191K',
        stage: 1,
        progress: 20,
        location: 'Canada',
        expectedPrincipal: '$191,000',
        term: '2 years',
        apr: '12.0%',
        offtake: 'Contract',
    },
];

export default function MarketplacePage() {
    const [mode, setMode] = useState<'live' | 'presale'>('live');
    const [selectedLiveAsset, setSelectedLiveAsset] = useState<typeof liveAssets[0] | null>(null);
    const [isLiveModalOpen, setIsLiveModalOpen] = useState(false);
    const [selectedPresaleAssetId, setSelectedPresaleAssetId] = useState<string | null>(null);

    const handleLiveAssetClick = (asset: typeof liveAssets[0]) => {
        setSelectedLiveAsset(asset);
        setIsLiveModalOpen(true);
    };

    const handleCloseLiveModal = () => {
        setIsLiveModalOpen(false);
        setTimeout(() => setSelectedLiveAsset(null), 300);
    };

    const selectedPresaleAsset = presaleAssets.find(a => a.id === selectedPresaleAssetId);

    return (
        <div className="flex h-screen bg-background font-sans text-foreground overflow-hidden">
            <Sidebar />

            {/* Main Content - Centered */}
            <div className="flex-1 flex justify-center overflow-hidden">
                <main className="max-w-7xl overflow-auto p-8 w-full">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-text-primary">RWA Marketplace</h1>
                                <p className="text-sm text-text-secondary mt-1">
                                    {mode === 'live'
                                        ? 'Invest in live GPU assets'
                                        : 'Presale assets in development'}
                                </p>
                            </div>
                            <ModeToggle mode={mode} onModeChange={setMode} />
                        </div>
                        <ConnectWalletButton />
                    </div>

                    {/* Asset Grid */}
                    {mode === 'live' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {liveAssets.map((asset) => (
                                <AssetCard
                                    key={asset.id}
                                    {...asset}
                                    onClick={() => handleLiveAssetClick(asset)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {presaleAssets.map((asset) => (
                                <PresaleCard
                                    key={asset.id}
                                    id={asset.id}
                                    name={asset.name}
                                    amount={asset.amount}
                                    location={asset.location}
                                    stage={asset.stage}
                                    progress={asset.progress}
                                    onClick={() => setSelectedPresaleAssetId(asset.id)}
                                />
                            ))}
                        </div>
                    )}
                </main>
            </div>

            {/* Live Asset Modal (centered) */}
            <AssetModal
                isOpen={isLiveModalOpen}
                onClose={handleCloseLiveModal}
                asset={selectedLiveAsset}
            />

            {/* Presale Deal Details Panel (floating right) */}
            <DealDetailsPanel
                isOpen={!!selectedPresaleAssetId}
                onClose={() => setSelectedPresaleAssetId(null)}
                asset={selectedPresaleAsset || null}
            />
        </div>
    );
}
