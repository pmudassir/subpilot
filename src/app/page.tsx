import DashboardLayout from '@/components/layout/DashboardLayout';
import MetricCard from '@/components/ui/MetricCard';
import { dashboardMetrics, mrrGrowthData, recentTransactions } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard Overview">
      {/* Welcome Section */}
      <div className="mb-8 animate-fade-in">
        <h2 className="text-2xl font-bold tracking-tight text-slate-100">Welcome back, Founder.</h2>
        <p className="text-slate-500 text-sm mt-1">Here&apos;s how your business is performing today.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard
          label="Total MRR"
          value={`$${dashboardMetrics.totalMrr.toLocaleString()}`}
          change={dashboardMetrics.mrrChange}
          icon="payments"
        />
        <MetricCard
          label="Total Subscribers"
          value={dashboardMetrics.totalSubscribers.toLocaleString()}
          change={dashboardMetrics.subscribersChange}
          icon="group"
          iconColor="bg-accent-cyan/10 text-accent-cyan"
          borderHover="hover:border-accent-cyan/50"
        />
        <MetricCard
          label="Monthly Revenue"
          value={`$${dashboardMetrics.monthlyRevenue.toLocaleString()}`}
          change={dashboardMetrics.revenueChange}
          icon="account_balance_wallet"
        />
        <MetricCard
          label="Churn Rate"
          value={`${dashboardMetrics.churnRate}%`}
          change={dashboardMetrics.churnChange}
          icon="heart_broken"
          iconColor="bg-red-400/10 text-red-400"
          borderHover="hover:border-red-400/50"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Performance Chart */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-card-dark border border-border-dark">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-lg text-slate-100">Revenue Performance</h3>
              <p className="text-slate-500 text-xs">Dynamic tracking of your SaaS growth curve</p>
            </div>
            <div className="flex items-center gap-2 bg-bg-dark p-1 rounded-lg">
              <button className="px-3 py-1 text-xs font-medium bg-card-dark rounded-md shadow-sm text-slate-100">
                30 Days
              </button>
              <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-200 transition-colors">
                90 Days
              </button>
            </div>
          </div>
          <div className="h-64 w-full relative">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#895af6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#895af6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,80 Q10,75 20,60 T40,65 T60,40 T80,45 T100,20 L100,100 L0,100 Z"
                fill="url(#chartGradient)"
              />
              <path
                d="M0,80 Q10,75 20,60 T40,65 T60,40 T80,45 T100,20"
                fill="none"
                stroke="#895af6"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx="20" cy="60" r="3" fill="#895af6" className="animate-pulse" />
              <circle cx="60" cy="40" r="3" fill="#895af6" />
              <circle cx="100" cy="20" r="3" fill="#895af6" />
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between pt-4 border-t border-border-dark text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </div>
        </div>

        {/* MRR Growth Bar Chart */}
        <div className="p-6 rounded-xl bg-card-dark border border-border-dark">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-lg text-slate-100">MRR Growth</h3>
              <p className="text-slate-500 text-xs">Monthly incremental expansion</p>
            </div>
            <span className="text-emerald-500 text-xs font-bold">+$4.5k</span>
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {mrrGrowthData.map((item, i) => {
              const isHighlight = i === mrrGrowthData.length - 1;
              const isPrimary = i === 2;
              return (
                <div key={item.month} className="flex flex-col items-center flex-1 gap-2">
                  <div
                    className={`w-full rounded-t-sm transition-all duration-500 ${
                      isHighlight
                        ? 'bg-accent-cyan shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                        : isPrimary
                        ? 'bg-primary'
                        : 'bg-bg-dark'
                    }`}
                    style={{ height: `${item.value}%` }}
                  />
                  <span className="text-[10px] text-slate-500 font-bold uppercase">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="mt-8 p-6 rounded-xl bg-card-dark border border-border-dark overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg text-slate-100">Recent Transactions</h3>
          <button className="text-sm font-medium text-primary hover:underline underline-offset-4">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-dark">
                <th className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                <th className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="py-3 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark/50">
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${tx.color} flex items-center justify-center text-xs font-bold`}>
                        {tx.initials}
                      </div>
                      <span className="text-sm font-medium text-slate-100">{tx.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter ${
                      tx.status === 'Active'
                        ? 'bg-emerald-500/10 text-emerald-500'
                        : 'bg-slate-500/10 text-slate-500'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-500">{tx.product}</td>
                  <td className="py-4 px-4 text-sm font-bold text-slate-100">${tx.amount.toLocaleString()}.00</td>
                  <td className="py-4 px-4 text-sm text-slate-400">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
