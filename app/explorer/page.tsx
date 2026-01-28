import { Sidebar } from '@/components/sidebar';
import { ConnectWalletButton } from '@/components/connect-wallet-button';
import { PriceChart } from '@/components/explorer/price-chart';
import { AssetAllocation } from '@/components/explorer/asset-allocation';
import { RecentActivity } from '@/components/explorer/recent-activity';

export default function ExplorerPage() {
    return (
        <div className="flex h-screen bg-background font-sans text-foreground overflow-hidden">
            <Sidebar />

            {/* Main Content - Centered */}
            <div className="flex-1 flex justify-center overflow-hidden">
                <main className="max-w-7xl overflow-auto p-8 w-full">
                    {/* Header with Wallet Button */}
                    <div className="flex justify-end mb-6">
                        <ConnectWalletButton />
                    </div>

                    {/* Main Layout: Chart + Breakdown - Fixed Height */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 h-[400px]">
                        {/* Price Chart - Takes 2 columns */}
                        <div className="lg:col-span-2 h-full">
                            <PriceChart />
                        </div>

                        {/* Breakdown Section - Takes 1 column */}
                        <div className="h-full">
                            <div className="bg-card rounded-lg p-6 border border-border h-full flex flex-col justify-center">
                                <h3 className="text-sm font-medium text-text-secondary mb-6">Breakdown</h3>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-xs text-text-secondary mb-1">TPE (Total Protocol Earnings)</p>
                                        <p className="text-2xl font-bold text-text-primary">$8.50K</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-secondary mb-1">Total Assets Locked</p>
                                        <p className="text-2xl font-bold text-text-primary">20</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-secondary mb-1">Active Network Users</p>
                                        <p className="text-2xl font-bold text-text-primary">89</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section - Asset Allocation & Recent Activity */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <AssetAllocation />
                        <RecentActivity />
                    </div>
                </main>
            </div>
        </div>
    );
}
