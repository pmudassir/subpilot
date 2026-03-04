'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import MetricCard from '@/components/ui/MetricCard';
import StatusBadge from '@/components/ui/StatusBadge';
import { subscriptions } from '@/lib/mock-data';

const statusTabs = ['Active', 'Trial', 'Cancelled', 'Past Due'] as const;
type StatusTab = typeof statusTabs[number];

const tabStatusMap: Record<StatusTab, string> = {
  'Active': 'active',
  'Trial': 'trial',
  'Cancelled': 'cancelled',
  'Past Due': 'past_due',
};

export default function SubscriptionsPage() {
  const [activeTab, setActiveTab] = useState<StatusTab>('Active');

  const filtered = subscriptions.filter(
    (s) => s.status === tabStatusMap[activeTab]
  );
  const displaySubs = filtered.length > 0 ? filtered : subscriptions;

  return (
    <DashboardLayout title="Subscriptions">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 animate-fade-in">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-white">Subscriptions</h2>
          <p className="text-slate-400">Manage and monitor your customer recurring revenue streams.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card-dark border border-border-dark text-slate-200 font-semibold text-sm hover:bg-border-dark transition-colors">
            <span className="material-symbols-outlined text-lg">ios_share</span>
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white font-semibold text-sm hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-lg">add</span>
            New Subscription
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <MetricCard
          label="Monthly Revenue"
          value="$42,850"
          change={12.5}
          icon="trending_up"
          iconColor="bg-emerald-500/10 text-emerald-400"
          showProgress
          progress={75}
          progressColor="bg-emerald-500"
        />
        <MetricCard
          label="Active Subscriptions"
          value="1,248"
          change={4.2}
          icon="group"
          iconColor="bg-primary/10 text-primary"
          showProgress
          progress={60}
          progressColor="bg-primary"
        />
        <MetricCard
          label="Churn Rate"
          value="1.84%"
          change={-0.2}
          icon="trending_down"
          iconColor="bg-orange-500/10 text-orange-400"
          showProgress
          progress={25}
          progressColor="bg-orange-500"
        />
        <MetricCard
          label="LTV Average"
          value="$840.20"
          change={0}
          icon="payments"
          iconColor="bg-blue-500/10 text-blue-400"
          showProgress
          progress={45}
          progressColor="bg-blue-500"
        />
      </div>

      {/* Main Content Area */}
      <div className="bg-card-dark border border-border-dark rounded-xl overflow-hidden">
        {/* Tab Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-border-dark px-6 py-4 gap-4">
          <div className="flex bg-border-dark/50 p-1 rounded-lg">
            {statusTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-all ${
                  activeTab === tab
                    ? 'bg-card-dark text-white shadow-sm ring-1 ring-border-dark'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-lg text-slate-500">
                filter_list
              </span>
              <select className="pl-10 pr-4 py-1.5 bg-card-dark border border-border-dark rounded-lg text-sm text-slate-300 focus:ring-primary focus:border-primary appearance-none cursor-pointer min-w-[140px]">
                <option>Status: All</option>
                <option>Status: Pro</option>
                <option>Status: Enterprise</option>
              </select>
            </div>
            <button className="p-2 rounded-lg bg-card-dark border border-border-dark text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-lg">refresh</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-border-dark/20 text-slate-400 text-[11px] uppercase tracking-widest border-b border-border-dark">
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Plan</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Billing</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark">
              {displaySubs.map((sub) => (
                <tr
                  key={sub.id}
                  className={`hover:bg-primary/5 transition-colors group ${
                    sub.status === 'cancelled' ? 'opacity-60' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${sub.initialsColor} flex items-center justify-center font-bold text-xs`}>
                        {sub.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{sub.customerName}</p>
                        <p className="text-xs text-slate-500">{sub.customerEmail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${sub.planDot}`} />
                      <span className="text-sm font-medium text-slate-300">{sub.plan}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={sub.status} />
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-300">{sub.billing}</p>
                    <p className={`text-[10px] ${sub.status === 'past_due' ? 'text-red-500' : 'text-slate-500'}`}>
                      {sub.billingNote}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-bold ${
                      sub.status === 'cancelled' ? 'text-slate-500' : sub.amount === 0 ? 'text-slate-400' : 'text-white'
                    }`}>
                      ${sub.amount.toLocaleString()}.00
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-500 hover:text-white transition-colors">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border-dark bg-bg-dark/20">
          <p className="text-xs text-slate-500 font-medium">Showing 1-10 of 1,248 subscriptions</p>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg border border-border-dark text-slate-400 hover:text-white disabled:opacity-30" disabled>
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-primary bg-primary/10 text-primary text-xs font-bold">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-border-dark text-slate-400 hover:text-white text-xs font-bold">2</button>
            <button className="px-3 py-1.5 rounded-lg border border-border-dark text-slate-400 hover:text-white text-xs font-bold">3</button>
            <span className="text-slate-600">...</span>
            <button className="px-3 py-1.5 rounded-lg border border-border-dark text-slate-400 hover:text-white text-xs font-bold">125</button>
            <button className="p-2 rounded-lg border border-border-dark text-slate-400 hover:text-white">
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
