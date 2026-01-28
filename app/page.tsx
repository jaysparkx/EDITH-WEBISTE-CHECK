import { Sidebar } from '@/components/sidebar';
import { ConnectWalletButton } from '@/components/connect-wallet-button';
import { MetricCard } from '@/components/dashboard/metric-card';
import { TVLChart } from '@/components/dashboard/tvl-chart';
import { StakingChart } from '@/components/dashboard/staking-chart';
import { ProofOfReserves } from '@/components/dashboard/proof-of-reserves';
import { KeyRatios } from '@/components/dashboard/key-ratios';

export default function Home() {
  return (
    <div className="flex h-screen bg-background font-sans text-foreground overflow-hidden">
      <Sidebar />

      {/* Main Content - Centered with Header */}
      <div className="flex-1 flex justify-center overflow-hidden">
        <main className="max-w-7xl overflow-auto p-8 w-full">
          {/* Header with Wallet Button */}
          <div className="flex justify-end mb-6">
            <ConnectWalletButton />
          </div>

          {/* Dashboard Content */}
          <div className="space-y-6">
            {/* Dashboard Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[450px]">
              <MetricCard
                title="Total Value Locked"
                value="$656,078,040"
              >
                <TVLChart />
              </MetricCard>

              <MetricCard
                title="Staking APY (USDa Staking Ratio)"
                value="6.87%"
                headerAction={<span className="text-lg font-bold text-accent-blue">(49%)</span>}
              >
                <StakingChart />
              </MetricCard>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProofOfReserves />
              <KeyRatios />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
