'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';

interface AssetModalProps {
    isOpen: boolean;
    onClose: () => void;
    asset: {
        name: string;
        location: string;
        utilization: number;
        temperature: string;
        revenue: string;
    } | null;
}

export function AssetModal({ isOpen, onClose, asset }: AssetModalProps) {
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
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/20 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-card rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-auto border border-border">
                {/* Header */}
                <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-text-primary">{asset.name}</h2>
                        <p className="text-sm text-text-secondary mt-1">{asset.location}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-background rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-text-secondary" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Left: Asset Details */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-text-primary mb-4">Performance Metrics</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-background rounded-lg p-4">
                                        <p className="text-xs text-text-secondary mb-1">Reliability</p>
                                        <p className="text-2xl font-bold text-text-primary">99.9%</p>
                                    </div>
                                    <div className="bg-background rounded-lg p-4">
                                        <p className="text-xs text-text-secondary mb-1">Hourly Rate</p>
                                        <p className="text-2xl font-bold text-text-primary">$3.73/h</p>
                                    </div>
                                    <div className="bg-background rounded-lg p-4">
                                        <p className="text-xs text-text-secondary mb-1">Total FLOPS</p>
                                        <p className="text-2xl font-bold text-text-primary">107.1</p>
                                    </div>
                                    <div className="bg-background rounded-lg p-4">
                                        <p className="text-xs text-text-secondary mb-1">Token Price</p>
                                        <p className="text-2xl font-bold text-text-primary">$1.00</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-text-primary mb-4">GPU Specifications</h3>
                                <div className="bg-background rounded-lg p-4 space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-text-secondary">GPU Model</span>
                                        <span className="text-sm font-medium text-text-primary">H100 SXM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-text-secondary">GPU Count</span>
                                        <span className="text-sm font-medium text-text-primary">2 GPUs</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-text-secondary">GPU Memory</span>
                                        <span className="text-sm font-medium text-text-primary">159.3 GB</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-text-secondary">Max Power</span>
                                        <span className="text-sm font-medium text-text-primary">700W</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-text-primary mb-4">System Specifications</h3>
                                <div className="bg-background rounded-lg p-4 space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-text-secondary">CPU</span>
                                        <span className="text-sm font-medium text-text-primary">Xeon Platinum 8462Y+</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-text-secondary">Cores</span>
                                        <span className="text-sm font-medium text-text-primary">128 cores</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-text-secondary">System RAM</span>
                                        <span className="text-sm font-medium text-text-primary">504 GB</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Investment Form */}
                        <div className="space-y-6">
                            <div className="bg-background rounded-lg p-6">
                                <h3 className="text-lg font-bold text-text-primary mb-4">Invest Now</h3>

                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm text-text-secondary">Total Value:</span>
                                            <span className="text-sm font-bold text-text-primary">$35,000.00</span>
                                        </div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm text-text-secondary">Available:</span>
                                            <span className="text-sm font-bold text-accent-green">$34,990.00</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-sm text-text-secondary">Sold:</span>
                                            <span className="text-sm font-bold text-text-primary">$10.00</span>
                                        </div>
                                    </div>

                                    <div className="border-t border-border pt-4">
                                        <label className="text-sm font-medium text-text-primary mb-2 block">
                                            Payment Token
                                        </label>
                                        <div className="flex gap-2">
                                            <button className="flex-1 py-2 px-4 bg-[#d4cfc7] text-text-primary rounded-lg text-sm font-medium border border-[#b8b3ab]">
                                                USDC
                                            </button>
                                            <button className="flex-1 py-2 px-4 bg-card text-text-secondary rounded-lg text-sm font-medium border border-border hover:bg-background">
                                                USDT
                                            </button>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-text-primary mb-2 block">
                                            Investment Amount (USDC)
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                placeholder="0.00"
                                                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-text-primary focus:outline-none focus:border-[#b8b3ab]"
                                            />
                                            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-secondary hover:text-text-primary">
                                                MAX
                                            </button>
                                        </div>
                                        <p className="text-xs text-text-secondary mt-1">
                                            Investment Range: $10.00 - $100,000.00
                                        </p>
                                    </div>

                                    <button className="w-full py-3 bg-[#d4cfc7] text-text-primary rounded-lg font-medium hover:bg-[#c9c4bc] transition-colors border border-[#b8b3ab]">
                                        Invest Now
                                    </button>
                                </div>
                            </div>

                            <div className="bg-background rounded-lg p-6">
                                <h4 className="text-sm font-bold text-text-primary mb-3">Investment Details</h4>
                                <div className="space-y-2 text-xs text-text-secondary">
                                    <p>• Minimum investment: $10.00</p>
                                    <p>• Expected APY: 15-20%</p>
                                    <p>• Lock period: Flexible</p>
                                    <p>• Revenue distribution: Monthly</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
