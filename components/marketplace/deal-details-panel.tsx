'use client';

import { X, Check } from 'lucide-react';
import { useEffect } from 'react';

interface DealDetailsProps {
    isOpen: boolean;
    onClose: () => void;
    asset: {
        name: string;
        location: string;
        expectedPrincipal: string;
        term: string;
        apr: string;
        offtake: string;
        stage: number;
    } | null;
}

const stages = [
    {
        number: 1,
        title: 'Term Sheet Executed',
        description: 'Terms have been agreed to and underwriting is underway',
    },
    {
        number: 2,
        title: 'Purchase Order Placed',
        description: 'Borrower has placed its order with the OEM for equipment and is waiting for delivery',
    },
    {
        number: 3,
        title: 'Equipment Out For Delivery',
        description: 'The servers have been delivered to the data center and are being installed currently',
    },
    {
        number: 4,
        title: 'Equipment Delivered and Installed',
        description: 'Successful installation and burn-in of the servers has been independently confirmed',
    },
    {
        number: 5,
        title: 'Warehouse Receipt Issued',
        description: 'The Data Center has issued the warehouse receipt, ready for tokenization and posting as collateral',
    },
];

export function DealDetailsPanel({ isOpen, onClose, asset }: DealDetailsProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen || !asset) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/20 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Floating Panel - Right Side */}
            <div className="relative bg-card rounded-l-lg shadow-xl w-[450px] h-full overflow-auto border-l border-border animate-slide-in-right">
                {/* Header */}
                <div className="sticky top-0 bg-card border-b border-border p-6 flex items-start justify-between z-10">
                    <div>
                        <h2 className="text-xl font-bold text-text-primary">Deal Details</h2>
                        <p className="text-sm text-text-secondary mt-1">{asset.name}</p>
                        <p className="text-xs text-text-secondary">{asset.location}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-background rounded transition-colors"
                    >
                        <X className="w-5 h-5 text-text-secondary" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Deal Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-xs text-text-secondary mb-1">Expected Principal</p>
                            <p className="text-sm font-bold text-text-primary">{asset.expectedPrincipal}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary mb-1">Term</p>
                            <p className="text-sm font-bold text-text-primary">{asset.term}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary mb-1">APR</p>
                            <p className="text-sm font-bold text-text-primary">{asset.apr}</p>
                        </div>
                        <div>
                            <p className="text-xs text-text-secondary mb-1">Offtake</p>
                            <p className="text-sm font-bold text-text-primary">{asset.offtake}</p>
                        </div>
                    </div>

                    {/* Stages */}
                    <div>
                        <h3 className="text-sm font-bold text-text-primary mb-4">Progress Stages</h3>
                        <div className="space-y-4">
                            {stages.map((stageInfo) => {
                                const isCompleted = stageInfo.number <= asset.stage;
                                const isCurrent = stageInfo.number === asset.stage;

                                return (
                                    <div key={stageInfo.number} className="flex gap-3">
                                        {/* Stage Indicator */}
                                        <div className="flex flex-col items-center">
                                            <div
                                                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${isCompleted
                                                        ? 'bg-accent-green border-accent-green'
                                                        : 'bg-background border-border'
                                                    }`}
                                            >
                                                {isCompleted ? (
                                                    <Check className="w-4 h-4 text-white" />
                                                ) : (
                                                    <span className="text-xs text-text-secondary">{stageInfo.number}</span>
                                                )}
                                            </div>
                                            {stageInfo.number < 5 && (
                                                <div
                                                    className={`w-0.5 h-12 ${isCompleted ? 'bg-accent-green' : 'bg-border'
                                                        }`}
                                                />
                                            )}
                                        </div>

                                        {/* Stage Content */}
                                        <div className="flex-1 pb-4">
                                            <p
                                                className={`text-sm font-medium ${isCurrent ? 'text-text-primary' : 'text-text-secondary'
                                                    }`}
                                            >
                                                Stage {stageInfo.number}
                                            </p>
                                            <p className="text-sm font-bold text-text-primary mt-0.5">
                                                {stageInfo.title}
                                            </p>
                                            <p className="text-xs text-text-secondary mt-1">
                                                {stageInfo.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Offtake Section */}
                    <div className="bg-background rounded-lg p-4">
                        <h4 className="text-sm font-bold text-text-primary mb-2">Offtake</h4>
                        <p className="text-xs text-text-secondary leading-relaxed">
                            How the future compute produced by the underlying assets will be monetized.
                        </p>
                        <div className="mt-3 space-y-2 text-xs">
                            <div>
                                <p className="font-medium text-text-primary">Contract</p>
                                <p className="text-text-secondary">
                                    A single party has agreed to purchase the future compute output. Revenues are
                                    predictable and stable, calculated as a fixed amount per GPU per month over the
                                    life of the contract.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
