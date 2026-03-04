import DashboardLayout from '@/components/layout/DashboardLayout';
import MetricCard from '@/components/ui/MetricCard';
import Sparkline from '@/components/ui/Sparkline';
import StatusBadge from '@/components/ui/StatusBadge';
import { products } from '@/lib/mock-data';

export default function ProductsPage() {
  return (
    <DashboardLayout title="Products">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8 animate-fade-in">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-bold tracking-tight text-slate-100">Products Management</h2>
          <p className="text-slate-500 text-base">Overview of your current SaaS product performance and subscription health.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center justify-center rounded-lg h-9 px-4 border border-primary/20 bg-primary/5 text-primary text-sm font-medium hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-lg mr-2">download</span>
            Export CSV
          </button>
          <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-lg mr-2">add</span>
            Add Product
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <MetricCard label="Total MRR" value="$42,500" change={5.2} icon="payments" />
        <MetricCard label="Active Subscribers" value="1,284" change={3.1} icon="group" />
        <MetricCard label="Avg. Churn Rate" value="2.4%" change={-0.8} icon="analytics" />
      </div>

      {/* Products Table */}
      <div className="rounded-xl border border-border-dark bg-card-dark overflow-hidden shadow-sm mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary/5">
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">MRR Performance</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Subscribers</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-center">Growth</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-primary/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg ${product.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <span className="material-symbols-outlined">{product.icon}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-100">{product.name}</p>
                        <p className="text-xs text-slate-500">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <Sparkline data={product.sparkline} />
                      <p className={`text-sm font-medium ${product.mrr > 0 ? 'text-slate-100' : 'text-slate-500'}`}>
                        ${product.mrr.toLocaleString()}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-300">{product.subscribers} active</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        product.growth > 0
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : product.growth < 0
                          ? 'bg-rose-500/10 text-rose-500'
                          : 'bg-slate-500/10 text-slate-500'
                      }`}>
                        {product.growth > 0 ? '+' : ''}{product.growth}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={product.status as 'active' | 'beta'} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-primary/5 bg-bg-dark/20 flex justify-between items-center">
          <p className="text-xs text-slate-500">Showing {products.length} of 12 products</p>
          <div className="flex gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded border border-border-dark text-slate-500 disabled:opacity-50" disabled>
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-border-dark text-slate-500">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Expansion Revenue */}
        <div className="rounded-xl border border-border-dark bg-card-dark p-6">
          <h3 className="text-sm font-bold mb-4 flex items-center gap-2 text-slate-100">
            <span className="material-symbols-outlined text-primary">trending_up</span>
            Expansion Revenue
          </h3>
          <div className="h-40 w-full flex items-end gap-3 px-2">
            {[30, 45, 60, 55, 75, 100, 85].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-primary rounded-t transition-all duration-500"
                style={{ height: `${h}%`, opacity: 0.2 + (i / 6) * 0.8 }}
              />
            ))}
          </div>
          <div className="mt-4 flex justify-between text-[10px] text-slate-500 uppercase font-semibold">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        {/* Recent Updates */}
        <div className="rounded-xl border border-border-dark bg-card-dark p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold mb-2 flex items-center gap-2 text-slate-100">
              <span className="material-symbols-outlined text-primary">new_releases</span>
              Recent Updates
            </h3>
            <p className="text-xs text-slate-500 mb-4">Latest product and pricing changes.</p>
          </div>
          <div className="space-y-4">
            {[
              { title: 'New Tier Added: AuthGuard Professional', time: '2 hours ago' },
              { title: 'Price Adjustment: CloudSync Enterprise', time: 'Yesterday, 4:15 PM' },
              { title: 'Product Renamed: "Flow" to "SecureFlow"', time: 'May 12, 2024' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 ${i < 2 ? 'bg-primary' : 'bg-slate-400'}`} />
                <div>
                  <p className="text-xs font-semibold text-slate-200">{item.title}</p>
                  <p className="text-[10px] text-slate-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 rounded-lg border border-primary/20 text-xs font-bold text-primary hover:bg-primary/5 transition-colors">
            View Activity Log
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
