export interface DashboardMetrics {
  totalMrr: number;
  mrrChange: number;
  totalSubscribers: number;
  subscribersChange: number;
  monthlyRevenue: number;
  revenueChange: number;
  churnRate: number;
  churnChange: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  mrr: number;
  subscribers: number;
  growth: number;
  status: 'active' | 'beta' | 'inactive';
  icon: string;
  iconColor: string;
  sparkline: number[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  product: string;
  plan: string;
  status: 'active' | 'past_due' | 'trialing' | 'canceled';
  mrr: number;
}

export interface Subscription {
  id: string;
  customerName: string;
  customerEmail: string;
  initials: string;
  initialsColor: string;
  plan: string;
  planDot: string;
  status: 'active' | 'trial' | 'past_due' | 'cancelled';
  billing: string;
  billingNote: string;
  amount: number;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  letter: string;
  bgColor: string;
  textColor: string;
  status: 'connected' | 'available' | 'pending' | 'coming_soon';
}

export interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  label: string;
}

export type NavItem = {
  label: string;
  href: string;
  icon: string;
};
