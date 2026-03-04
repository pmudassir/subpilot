import DashboardLayout from '@/components/layout/DashboardLayout';
import MetricCard from '@/components/ui/MetricCard';
import { revenueData, realtimeActivity } from '@/lib/mock-data';

export default function AnalyticsPage() {
  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));

  return (
    <DashboardLayout title="Analytics">
      {/* Hero */}
      <div className="flex flex-col gap-2 mb-8 animate-fade-in">
        <h2 className="text-3xl font-black tracking-tight text-slate-100">Analytics Insights</h2>
        <p className="text-slate-400">Real-time subscription performance and revenue metrics across all regions.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          label="Total MRR"
          value="$42,500"
          change={12.5}
          icon="payments"
          showProgress
          progress={75}
        />
        <MetricCard
          label="Active Subs"
          value="1,240"
          change={5.4}
          icon="group"
          iconColor="bg-accent-cyan/10 text-accent-cyan"
          showProgress
          progress={60}
          progressColor="bg-accent-cyan"
        />
        <MetricCard
          label="Churn Rate"
          value="2.4%"
          change={-0.2}
          icon="trending_down"
          iconColor="bg-rose-500/10 text-rose-500"
          showProgress
          progress={15}
          progressColor="bg-rose-500"
        />
        <MetricCard
          label="Net Revenue"
          value="$38,200"
          change={8.2}
          icon="account_balance_wallet"
          showProgress
          progress={68}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* MRR Growth Bar */}
        <div className="lg:col-span-2 bg-card-dark p-6 rounded-xl border border-border-dark shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-100">MRR Growth</h3>
              <p className="text-sm text-slate-500">Monthly recurring revenue trend over time</p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-medium text-slate-500">Current</span>
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                <div className="w-2 h-2 rounded-full bg-slate-600" />
                <span className="text-xs font-medium text-slate-500">Previous</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full relative flex items-end justify-between px-2 gap-4">
            {revenueData.map((item, i) => {
              const heightPct = (item.revenue / maxRevenue) * 100;
              const isLast = i === revenueData.length - 1;
              return (
                <div key={item.month} className="flex-1 bg-primary/20 rounded-t relative group" style={{ height: `${heightPct}%` }}>
                  <div className={`absolute inset-x-0 bottom-0 bg-primary h-full rounded-t ${isLast ? 'animate-pulse' : ''}`} />
                  <div className="hidden group-hover:block absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">
                    {item.label}{isLast ? ' (Est)' : ''}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-4 px-2 text-xs text-slate-400 font-medium">
            {revenueData.map((d) => (
              <span key={d.month}>{d.month}</span>
            ))}
          </div>
        </div>

        {/* Donut Chart */}
        <div className="bg-card-dark p-6 rounded-xl border border-border-dark shadow-sm flex flex-col">
          <h3 className="text-lg font-bold mb-1 text-slate-100">Revenue by Plan</h3>
          <p className="text-sm text-slate-500 mb-8">Distribution of billing tiers</p>
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <svg className="w-48 h-48 -rotate-90">
              <circle cx="96" cy="96" r="80" fill="transparent" stroke="currentColor" strokeWidth="20" className="text-border-dark" />
              <circle cx="96" cy="96" r="80" fill="transparent" stroke="currentColor" strokeWidth="20" strokeDasharray="502" strokeDashoffset="150" className="text-primary" />
              <circle cx="96" cy="96" r="80" fill="transparent" stroke="currentColor" strokeWidth="20" strokeDasharray="502" strokeDashoffset="400" className="text-accent-cyan" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-slate-100">1.2k</span>
              <span className="text-xs text-slate-400">Total Users</span>
            </div>
          </div>
          <div className="space-y-3 mt-8">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-slate-200">Enterprise Plan</span>
              </div>
              <span className="font-semibold text-slate-100">65%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent-cyan" />
                <span className="text-slate-200">Pro Plan</span>
              </div>
              <span className="font-semibold text-slate-100">25%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-600" />
                <span className="text-slate-200">Starter Plan</span>
              </div>
              <span className="font-semibold text-slate-100">10%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
        {/* Churn Chart */}
        <div className="bg-card-dark p-6 rounded-xl border border-border-dark shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-100">Churn Rate (%)</h3>
            <button className="text-primary text-sm font-medium hover:underline">View detailed report</button>
          </div>
          <div className="h-48 flex items-end gap-2">
            {[20, 25, 30, 15, 10, 12, 8].map((h, i) => (
              <div
                key={i}
                className={`flex-1 bg-rose-500/20 rounded-t relative ${
                  i === 6 ? 'border-t-2 border-rose-500 bg-rose-500/40' : ''
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-4 p-4 bg-bg-dark rounded-lg border border-border-dark flex items-center gap-4">
            <span className="material-symbols-outlined text-rose-500">trending_down</span>
            <p className="text-sm text-slate-300">
              Churn is down <span className="font-bold text-rose-500">12%</span> compared to last quarter. Great job on customer success!
            </p>
          </div>
        </div>

        {/* Real-time Activity */}
        <div className="bg-card-dark p-6 rounded-xl border border-border-dark shadow-sm">
          <h3 className="text-lg font-bold mb-6 text-slate-100">Real-time Subscriptions</h3>
          <div className="space-y-6">
            {realtimeActivity.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full ${item.iconBg} flex items-center justify-center ${item.iconColor}`}>
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-100">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.subtitle}</p>
                </div>
                <span className="text-xs text-slate-400">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
