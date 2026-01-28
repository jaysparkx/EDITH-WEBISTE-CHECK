'use client';

import { MapPin } from 'lucide-react';

interface AssetCardProps {
    id: string;
    name: string;
    location: string;
    utilization: number;
    temperature: string;
    revenue: string;
    onClick: () => void;
}

export function AssetCard({ name, location, utilization, temperature, revenue, onClick }: AssetCardProps) {
    return (
        <div className="bg-card rounded-lg p-6 border border-border hover:border-[#b8b3ab] transition-colors">
            <div className="mb-4">
                <h3 className="text-lg font-bold text-text-primary mb-2">{name}</h3>
                <div className="flex items-center gap-1 text-xs text-text-secondary">
                    <MapPin className="w-3 h-3" />
                    <span>{location}</span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                    <p className="text-xs text-text-secondary mb-1">Utilization</p>
                    <p className="text-lg font-bold text-text-primary">{utilization}%</p>
                </div>
                <div>
                    <p className="text-xs text-text-secondary mb-1">Temp</p>
                    <p className="text-lg font-bold text-text-primary">{temperature}</p>
                </div>
                <div>
                    <p className="text-xs text-text-secondary mb-1">24h Revenue</p>
                    <p className="text-lg font-bold text-text-primary">{revenue}</p>
                </div>
            </div>

            <button
                onClick={onClick}
                className="w-full py-2.5 bg-[#d4cfc7] text-text-primary rounded-lg text-sm font-medium hover:bg-[#c9c4bc] transition-colors border border-[#b8b3ab]"
            >
                Invest Now
            </button>
        </div>
    );
}
