'use client';

interface PresaleAsset {
    id: string;
    name: string;
    amount: string;
    stage: number;
    progress: number;
}

interface PresaleSidebarProps {
    assets: PresaleAsset[];
    selectedAssetId: string | null;
    onAssetClick: (assetId: string) => void;
}

export function PresaleSidebar({ assets, selectedAssetId, onAssetClick }: PresaleSidebarProps) {
    return (
        <div className="w-64 bg-card border-r border-border p-4 overflow-auto">
            <h3 className="text-sm font-bold text-text-primary mb-4 uppercase">Presale</h3>

            <div className="space-y-3">
                {assets.map((asset) => (
                    <button
                        key={asset.id}
                        onClick={() => onAssetClick(asset.id)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${selectedAssetId === asset.id
                                ? 'bg-background border-[#b8b3ab]'
                                : 'bg-card border-border hover:border-[#b8b3ab]'
                            }`}
                    >
                        <div className="mb-2">
                            <p className="text-sm font-medium text-text-primary">{asset.name}</p>
                            <p className="text-xs text-text-secondary mt-0.5">{asset.amount}</p>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span className="text-text-secondary">Stage {asset.stage}/5</span>
                                <span className="text-text-secondary">{asset.progress}%</span>
                            </div>
                            <div className="h-1.5 bg-background rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-accent-green transition-all"
                                    style={{ width: `${asset.progress}%` }}
                                />
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
