interface MetricCardProps {
  label: string;
  value: string;
  change: number;
  icon: string;
  iconColor?: string;
  borderHover?: string;
  showProgress?: boolean;
  progress?: number;
  progressColor?: string;
}

export default function MetricCard({
  label,
  value,
  change,
  icon,
  iconColor = 'bg-primary/10 text-primary',
  borderHover = 'hover:border-primary/50',
  showProgress = false,
  progress = 0,
  progressColor = 'bg-primary',
}: MetricCardProps) {
  const isPositive = change >= 0;
  const isChurn = label.toLowerCase().includes('churn');
  const trendColor = isChurn
    ? (change <= 0 ? 'text-emerald-500' : 'text-red-400')
    : (isPositive ? 'text-emerald-500' : 'text-red-400');
  const trendIcon = isPositive ? 'trending_up' : 'trending_down';

  return (
    <div
      className={`p-6 rounded-xl bg-card-dark border border-border-dark flex flex-col justify-between ${borderHover} transition-colors group`}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {label}
        </span>
        <div className={`w-8 h-8 rounded-lg ${iconColor} flex items-center justify-center`}>
          <span className="material-symbols-outlined text-[18px]">{icon}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-2xl font-bold text-slate-100">{value}</span>
        <span className={`text-xs font-medium ${trendColor} flex items-center gap-1`}>
          <span className="material-symbols-outlined text-[14px]">{trendIcon}</span>
          {Math.abs(change)}% {isChurn ? 'improvement' : 'vs last month'}
        </span>
      </div>
      {showProgress && (
        <div className="mt-4 h-1 w-full bg-border-dark rounded-full overflow-hidden">
          <div
            className={`h-full ${progressColor} rounded-full transition-all duration-700`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
