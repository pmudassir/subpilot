import type { Product, Customer, Subscription, Integration, ActivityItem, RevenueDataPoint } from '@/types';

export const dashboardMetrics = {
  totalMrr: 42500,
  mrrChange: 12.5,
  totalSubscribers: 1240,
  subscribersChange: 8.2,
  monthlyRevenue: 48200,
  revenueChange: 15.3,
  churnRate: 2.4,
  churnChange: -0.4,
};

export const revenueData: RevenueDataPoint[] = [
  { month: 'Jan', revenue: 32000, label: '$32k' },
  { month: 'Feb', revenue: 34000, label: '$34k' },
  { month: 'Mar', revenue: 38000, label: '$38k' },
  { month: 'Apr', revenue: 37000, label: '$37k' },
  { month: 'May', revenue: 40000, label: '$40k' },
  { month: 'Jun', revenue: 42000, label: '$42k' },
  { month: 'Jul', revenue: 45000, label: '$45k' },
];

export const mrrGrowthData = [
  { month: 'Jan', value: 40 },
  { month: 'Feb', value: 55 },
  { month: 'Mar', value: 85 },
  { month: 'Apr', value: 60 },
  { month: 'May', value: 70 },
  { month: 'Jun', value: 95 },
];

export const products: Product[] = [
  {
    id: '1', name: 'CloudSync', category: 'File Storage', mrr: 24500, subscribers: 850,
    growth: 15.2, status: 'active', icon: 'cloud', iconColor: 'text-primary bg-primary/20',
    sparkline: [3, 4, 6, 5, 7, 8],
  },
  {
    id: '2', name: 'DataPulse', category: 'Analytics Engine', mrr: 12800, subscribers: 320,
    growth: 8.4, status: 'active', icon: 'monitoring', iconColor: 'text-indigo-500 bg-indigo-500/20',
    sparkline: [4, 3, 5, 4, 6, 5],
  },
  {
    id: '3', name: 'SecureFlow', category: 'API Gateway', mrr: 5200, subscribers: 114,
    growth: -2.1, status: 'beta', icon: 'security', iconColor: 'text-orange-500 bg-orange-500/20',
    sparkline: [8, 7, 6, 5, 4, 4],
  },
  {
    id: '4', name: 'AuthGuard', category: 'Identity Provider', mrr: 0, subscribers: 0,
    growth: 0, status: 'beta', icon: 'shield_person', iconColor: 'text-teal-500 bg-teal-500/20',
    sparkline: [1, 1, 1, 1, 1, 1],
  },
];

export const customers: Customer[] = [
  { id: '1', name: 'Alex Rivera', email: 'alex.rivera@design.co', product: 'SubPilot Pro', plan: 'Annual', status: 'active', mrr: 199 },
  { id: '2', name: 'Sarah Jenkins', email: 'sarah@studio.io', product: 'SubPilot Lite', plan: 'Monthly', status: 'active', mrr: 49 },
  { id: '3', name: 'Marcus Thorne', email: 'm.thorne@enterprise.com', product: 'SubPilot Pro', plan: 'Monthly', status: 'past_due', mrr: 199 },
  { id: '4', name: 'Elena Rodriguez', email: 'elena.rod@creative.io', product: 'SubPilot Pro', plan: 'Annual', status: 'active', mrr: 199 },
  { id: '5', name: 'Kevin Chang', email: 'k.chang@startup.co', product: 'SubPilot Lite', plan: 'Trial', status: 'trialing', mrr: 0 },
  { id: '6', name: 'Jordan Davis', email: 'jordan@acmecorp.com', product: 'SubPilot Pro', plan: 'Annual', status: 'active', mrr: 299 },
  { id: '7', name: 'Maria Kozlov', email: 'maria@devtools.io', product: 'SubPilot Lite', plan: 'Monthly', status: 'active', mrr: 49 },
  { id: '8', name: 'Samuel Hughes', email: 'sam@bigco.com', product: 'SubPilot Pro', plan: 'Annual', status: 'canceled', mrr: 0 },
];

export const subscriptions: Subscription[] = [
  { id: '1', customerName: 'Alex Anderson', customerEmail: 'alex@stripe.com', initials: 'AA', initialsColor: 'bg-primary/10 text-primary', plan: 'Enterprise', planDot: 'bg-primary', status: 'active', billing: 'Monthly', billingNote: 'Next: Oct 12, 2024', amount: 2400 },
  { id: '2', customerName: 'Sarah Kline', customerEmail: 'sarah@linear.app', initials: 'SK', initialsColor: 'bg-orange-500/10 text-orange-400', plan: 'Professional', planDot: 'bg-slate-500', status: 'trial', billing: 'Monthly', billingNote: 'Ends: Sept 28, 2024', amount: 0 },
  { id: '3', customerName: 'Marcus Jensen', customerEmail: 'marcus@github.com', initials: 'MJ', initialsColor: 'bg-emerald-500/10 text-emerald-400', plan: 'Enterprise', planDot: 'bg-primary', status: 'past_due', billing: 'Annual', billingNote: 'Retrying payment...', amount: 12000 },
  { id: '4', customerName: 'Elena Moreno', customerEmail: 'elena@vercel.com', initials: 'EM', initialsColor: 'bg-slate-500/10 text-slate-400', plan: 'Professional', planDot: 'bg-slate-500', status: 'cancelled', billing: 'Monthly', billingNote: 'Ended: Aug 12, 2024', amount: 99 },
];

export const integrations: Integration[] = [
  { id: '1', name: 'Stripe', description: 'Sync subscriptions, multi-currency payments, and tax calculations. Real-time webhook support enabled.', letter: 'S', bgColor: 'bg-gradient-to-br from-indigo-500 to-purple-600', textColor: 'text-white', status: 'connected' },
  { id: '2', name: 'Paddle', description: 'Complete Merchant of Record solution. Sync your Paddle billing data and subscription lifecycle events.', letter: 'P', bgColor: 'bg-slate-900', textColor: 'text-white', status: 'available' },
  { id: '3', name: 'LemonSqueezy', description: 'Modern e-commerce for software. Connect to automate your license management and store performance analytics.', letter: 'L', bgColor: 'bg-yellow-400', textColor: 'text-slate-900', status: 'pending' },
  { id: '4', name: 'Braintree', description: "Integration via PayPal's robust payment stack. Sync recurring billing and customer vault profiles.", letter: 'B', bgColor: 'bg-blue-600', textColor: 'text-white', status: 'available' },
];

export const recentTransactions = [
  { id: '1', name: 'Jordan Davis', initials: 'JD', color: 'bg-indigo-500/20 text-indigo-500', status: 'Active', product: 'Scale Plan (Yearly)', amount: 1200, date: 'Oct 12, 2023' },
  { id: '2', name: 'Maria Kozlov', initials: 'MK', color: 'bg-amber-500/20 text-amber-500', status: 'Active', product: 'Pro Plan (Monthly)', amount: 49, date: 'Oct 11, 2023' },
  { id: '3', name: 'Samuel Hughes', initials: 'SH', color: 'bg-cyan-500/20 text-cyan-500', status: 'Pending', product: 'Enterprise Custom', amount: 2500, date: 'Oct 10, 2023' },
];

export const realtimeActivity: ActivityItem[] = [
  { id: '1', title: 'New Enterprise Subscription', subtitle: 'Acme Corp • $2,400/mo', time: '2m ago', icon: 'add_circle', iconBg: 'bg-accent-cyan/20', iconColor: 'text-accent-cyan' },
  { id: '2', title: 'Pro Plan Renewed', subtitle: 'DesignFlow • $299/mo', time: '14m ago', icon: 'refresh', iconBg: 'bg-primary/20', iconColor: 'text-primary' },
  { id: '3', title: 'Payment Failed', subtitle: 'Global Tech • $89/mo', time: '1h ago', icon: 'warning', iconBg: 'bg-amber-500/20', iconColor: 'text-amber-500' },
];
