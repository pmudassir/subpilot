'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatusBadge from '@/components/ui/StatusBadge';
import { customers } from '@/lib/mock-data';

const tabs = ['All Customers', 'Active', 'Past Due', 'Trialing', 'Canceled'] as const;

type TabFilter = typeof tabs[number];

const tabFilterMap: Record<TabFilter, string | null> = {
  'All Customers': null,
  'Active': 'active',
  'Past Due': 'past_due',
  'Trialing': 'trialing',
  'Canceled': 'canceled',
};

export default function CustomersPage() {
  const [activeTab, setActiveTab] = useState<TabFilter>('All Customers');

  const filtered = tabFilterMap[activeTab]
    ? customers.filter((c) => c.status === tabFilterMap[activeTab])
    : customers;

  return (
    <DashboardLayout title="Customers">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 animate-fade-in">
        <div>
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider">
            <span>Directory</span>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-primary">Customers</span>
          </nav>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-100">Customer Directory</h2>
          <p className="text-slate-400 mt-1">Manage and monitor your global subscriber base.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold border border-border-dark rounded-lg hover:bg-card-dark transition-all text-slate-200">
            <span className="material-symbols-outlined text-lg">download</span>
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-primary text-white rounded-lg hover:opacity-90 transition-all shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-lg">add</span>
            Add Customer
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-card-dark border border-border-dark rounded-xl overflow-hidden shadow-sm">
        {/* Filter Tabs */}
        <div className="p-4 border-b border-border-dark flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs font-bold rounded-md whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-500 hover:bg-bg-dark'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-100">
              <span className="material-symbols-outlined text-xl">filter_list</span>
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-100">
              <span className="material-symbols-outlined text-xl">sort</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-slate-500 text-[11px] uppercase tracking-widest border-b border-border-dark">
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Plan</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">MRR</th>
                <th className="px-6 py-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark">
              {filtered.map((customer) => (
                <tr key={customer.id} className="group hover:bg-bg-dark/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold flex-shrink-0 border border-primary/30">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm text-slate-100">{customer.name}</span>
                        <span className="text-xs text-slate-500">{customer.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-200">{customer.product}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-[10px] font-bold rounded bg-bg-dark text-slate-400 uppercase">
                      {customer.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={customer.status} />
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-right text-slate-100">
                    ${customer.mrr.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-1 text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border-dark flex items-center justify-between">
          <span className="text-xs text-slate-500">Showing {filtered.length} of 1,284 customers</span>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-100 disabled:opacity-30" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 text-xs font-bold bg-primary text-white rounded">1</button>
              <button className="w-8 h-8 text-xs font-medium hover:bg-bg-dark rounded text-slate-400">2</button>
              <button className="w-8 h-8 text-xs font-medium hover:bg-bg-dark rounded text-slate-400">3</button>
              <span className="px-1 text-slate-600">...</span>
              <button className="w-8 h-8 text-xs font-medium hover:bg-bg-dark rounded text-slate-400">257</button>
            </div>
            <button className="p-2 text-slate-400 hover:text-slate-100">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-card-dark p-6 rounded-xl border border-border-dark flex flex-col gap-1 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Growth</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-100">+12%</span>
            <span className="text-xs font-medium text-accent-cyan">vs last month</span>
          </div>
          <div className="mt-4 w-full bg-bg-dark h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-3/4 rounded-full" />
          </div>
        </div>
        <div className="bg-card-dark p-6 rounded-xl border border-border-dark flex flex-col gap-1 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Avg Lifetime Value</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-100">$1,420</span>
            <span className="text-xs font-medium text-accent-cyan">+5.2%</span>
          </div>
          <div className="mt-4 w-full bg-bg-dark h-1.5 rounded-full overflow-hidden">
            <div className="bg-accent-cyan h-full w-1/2 rounded-full" />
          </div>
        </div>
        <div className="bg-card-dark p-6 rounded-xl border border-border-dark flex flex-col gap-1 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Churn Rate</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-100">1.4%</span>
            <span className="text-xs font-medium text-red-500">-0.2%</span>
          </div>
          <div className="mt-4 w-full bg-bg-dark h-1.5 rounded-full overflow-hidden">
            <div className="bg-red-500 h-full w-1/5 rounded-full" />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
