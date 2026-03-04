'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Dashboard', href: '/', icon: 'dashboard' },
  { label: 'Products', href: '/products', icon: 'inventory_2' },
  { label: 'Customers', href: '/customers', icon: 'group' },
  { label: 'Subscriptions', href: '/subscriptions', icon: 'sync_alt' },
  { label: 'Analytics', href: '/analytics', icon: 'bar_chart' },
  { label: 'Integrations', href: '/integrations', icon: 'extension' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 border-r border-border-dark flex flex-col bg-bg-dark">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
          <span className="material-symbols-outlined text-xl">rocket_launch</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight text-slate-100">SubPilot</span>
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Founder OS</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-500 hover:bg-card-dark'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-border-dark">
          <Link
            href="/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-500 hover:bg-card-dark transition-colors group"
          >
            <span className="material-symbols-outlined text-[20px]">settings</span>
            <span className="text-sm font-medium">Settings</span>
          </Link>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border-dark">
        <div className="flex items-center gap-3 p-2 mb-3">
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold border border-primary/30">
            AR
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-slate-100">Alex Rivera</p>
            <p className="text-xs text-slate-500 truncate">Founder Plan</p>
          </div>
          <span className="material-symbols-outlined text-slate-400 text-sm">settings</span>
        </div>
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>New Subscription</span>
        </button>
      </div>
    </aside>
  );
}
