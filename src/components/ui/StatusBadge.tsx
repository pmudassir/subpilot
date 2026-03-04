type StatusVariant = 'active' | 'trial' | 'trialing' | 'past_due' | 'cancelled' | 'canceled' | 'pending' | 'beta';

const variantStyles: Record<string, { bg: string; text: string; label: string }> = {
  active: { bg: 'bg-emerald-500/10 ring-emerald-500/20', text: 'text-emerald-400', label: 'Active' },
  trial: { bg: 'bg-primary/10 ring-primary/20', text: 'text-primary', label: 'Trial' },
  trialing: { bg: 'bg-amber-500/10 ring-amber-500/20', text: 'text-amber-500', label: 'Trialing' },
  past_due: { bg: 'bg-red-500/10 ring-red-500/20', text: 'text-red-400', label: 'Past Due' },
  cancelled: { bg: 'bg-slate-500/10 ring-slate-500/20', text: 'text-slate-400', label: 'Cancelled' },
  canceled: { bg: 'bg-slate-500/10 ring-slate-500/20', text: 'text-slate-400', label: 'Canceled' },
  pending: { bg: 'bg-amber-500/10 ring-amber-500/20', text: 'text-amber-400', label: 'Pending' },
  beta: { bg: 'bg-primary/10 ring-primary/20', text: 'text-primary', label: 'Beta' },
};

interface StatusBadgeProps {
  status: StatusVariant;
  showDot?: boolean;
}

export default function StatusBadge({ status, showDot = true }: StatusBadgeProps) {
  const style = variantStyles[status] || variantStyles.active;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${style.bg} ${style.text} ring-1 ring-inset`}
    >
      {showDot && (
        <span className={`w-1.5 h-1.5 rounded-full ${style.text.replace('text-', 'bg-')}`} />
      )}
      {style.label}
    </span>
  );
}
