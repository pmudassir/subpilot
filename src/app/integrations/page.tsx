'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { integrations } from '@/lib/mock-data';

const providerTabs = ['All Providers', 'Connected', 'Available', 'Coming Soon'] as const;

export default function IntegrationsPage() {
  const [activeTab, setActiveTab] = useState<string>('All Providers');

  const filtered = activeTab === 'All Providers'
    ? integrations
    : activeTab === 'Connected'
    ? integrations.filter((i) => i.status === 'connected')
    : activeTab === 'Available'
    ? integrations.filter((i) => i.status === 'available')
    : integrations.filter((i) => i.status === 'coming_soon');

  return (
    <DashboardLayout title="Integrations">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 animate-fade-in">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-widest">
            <span className="material-symbols-outlined text-sm">hub</span>
            Connect Apps
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-white">Integrations</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Centralize your subscription data. Connect your payment providers to automatically sync customers, MRR, and churn metrics.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex h-11 items-center justify-center rounded-xl px-5 bg-card-dark text-white text-sm font-semibold border border-border-dark hover:bg-border-dark transition-all">
            Documentation
          </button>
          <button className="flex h-11 items-center justify-center rounded-xl px-5 bg-primary text-white text-sm font-semibold shadow-lg shadow-primary/20 hover:brightness-110 transition-all">
            Request Provider
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border-dark mb-8 gap-8 overflow-x-auto whitespace-nowrap">
        {providerTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-2 pb-4 px-1 text-sm font-bold tracking-tight transition-colors border-b-2 ${
              activeTab === tab
                ? 'border-primary text-white'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            {tab}
            {tab === 'All Providers' && (
              <span className="bg-primary/10 text-primary text-[10px] px-1.5 py-0.5 rounded-full">
                {integrations.length + 1}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Provider Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((provider) => (
          <div
            key={provider.id}
            className="group relative flex flex-col bg-card-dark rounded-2xl border border-border-dark p-6 transition-all hover:shadow-xl hover:shadow-primary/5 hover:border-primary/50"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-xl bg-bg-dark border border-border-dark flex items-center justify-center overflow-hidden">
                <div className={`${provider.bgColor} w-full h-full flex items-center justify-center`}>
                  <span className={`${provider.textColor} font-bold text-xl`}>{provider.letter}</span>
                </div>
              </div>
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                provider.status === 'connected'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  : provider.status === 'pending'
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
              }`}>
                {provider.status === 'connected' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                )}
                {provider.status === 'pending' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                )}
                {provider.status === 'connected' ? 'Connected' : provider.status === 'pending' ? 'Pending' : 'Available'}
              </div>
            </div>
            <div className="flex flex-col mb-8">
              <h3 className="text-white text-xl font-bold mb-2">{provider.name}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{provider.description}</p>
            </div>
            <div className="mt-auto">
              {provider.status === 'connected' ? (
                <div className="flex gap-3">
                  <button className="flex-1 h-10 rounded-lg bg-bg-dark text-white text-xs font-bold border border-border-dark hover:bg-border-dark transition-all">
                    Settings
                  </button>
                  <button className="flex-1 h-10 rounded-lg bg-card-dark text-slate-500 text-xs font-bold border border-border-dark cursor-not-allowed">
                    Disconnect
                  </button>
                </div>
              ) : provider.status === 'pending' ? (
                <button className="w-full h-11 rounded-lg bg-border-dark text-slate-300 text-sm font-bold border border-primary/20 hover:bg-primary/20 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-lg">hourglass_empty</span>
                  Resume Setup
                </button>
              ) : (
                <button className="w-full h-11 rounded-lg bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:brightness-110 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-lg">add_link</span>
                  Connect Account
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Suggest Provider Card */}
        {activeTab === 'All Providers' && (
          <div className="group relative flex flex-col bg-card-dark rounded-2xl border border-border-dark border-dashed p-6 transition-all hover:border-primary/40">
            <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
              <div className="w-16 h-16 rounded-full bg-bg-dark flex items-center justify-center mb-4 text-slate-600 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-3xl">add</span>
              </div>
              <h3 className="text-white font-bold mb-1">Suggest a provider</h3>
              <p className="text-slate-500 text-xs">Don&apos;t see what you need?</p>
              <button className="mt-6 text-primary text-sm font-bold hover:underline">
                Contact Support
              </button>
            </div>
          </div>
        )}
      </div>

      {/* API & Webhooks Banner */}
      <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-bold text-white">API &amp; Webhooks</h3>
          <p className="text-slate-400 max-w-lg">
            Build your own custom integrations with our developer-friendly API and robust webhook system.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="flex h-11 items-center justify-center rounded-lg px-6 bg-card-dark text-white text-sm font-bold border border-border-dark hover:shadow-md transition-all">
            Developer Hub
          </button>
          <button className="flex h-11 items-center justify-center rounded-lg px-6 bg-primary text-white text-sm font-bold hover:brightness-110 transition-all">
            Create API Key
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-border-dark py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <span className="material-symbols-outlined text-sm">auto_awesome</span>
            <p className="text-xs font-medium text-slate-400">SubPilot © 2024. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-slate-500 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-slate-500 hover:text-primary transition-colors">Security</a>
            <a href="#" className="text-xs text-slate-500 hover:text-primary transition-colors">Status</a>
          </div>
        </div>
      </footer>
    </DashboardLayout>
  );
}
