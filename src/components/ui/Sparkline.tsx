interface SparklineProps {
  data: number[];
  color?: string;
  dimColor?: string;
}

export default function Sparkline({ data, color = 'bg-primary', dimColor = 'bg-primary/40' }: SparklineProps) {
  const max = Math.max(...data);
  return (
    <div className="h-4 w-20 flex items-end gap-[2px]">
      {data.map((val, i) => {
        const heightPct = max > 0 ? (val / max) * 100 : 10;
        const isHighlight = val >= max * 0.7;
        return (
          <div
            key={i}
            className={`w-1.5 rounded-full ${isHighlight ? color : dimColor}`}
            style={{ height: `${heightPct}%` }}
          />
        );
      })}
    </div>
  );
}
