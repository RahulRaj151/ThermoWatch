import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KpiMetricProps {
  label: string;
  value: string | number;
  delta?: number;
  deltaLabel?: string;
  subValue?: string;
  icon?: LucideIcon;
  variant?: 'default' | 'danger' | 'warning' | 'info' | 'success';
}

export const KpiMetric: React.FC<KpiMetricProps> = ({
  label,
  value,
  delta,
  deltaLabel = 'vs 24h ago',
  subValue,
  icon: Icon,
  variant = 'default'
}) => {
  let borderColor = 'border-border-subtle';
  let accentColor = 'text-sky-400';

  if (variant === 'danger') {
    borderColor = 'border-red-900/50 hover:border-red-700/60';
    accentColor = 'text-red-400';
  } else if (variant === 'warning') {
    borderColor = 'border-orange-900/50 hover:border-orange-700/60';
    accentColor = 'text-orange-400';
  } else if (variant === 'info') {
    borderColor = 'border-sky-900/50 hover:border-sky-700/60';
    accentColor = 'text-sky-400';
  } else if (variant === 'success') {
    borderColor = 'border-emerald-900/50 hover:border-emerald-700/60';
    accentColor = 'text-emerald-400';
  }

  return (
    <div
      className={`bg-background-surface border ${borderColor} rounded p-3 flex flex-col justify-between transition-colors`}
    >
      <div className="flex items-center justify-between text-slate-400 mb-1">
        <span className="text-[11px] font-medium tracking-wide uppercase truncate text-slate-300">
          {label}
        </span>
        {Icon && <Icon className={`w-3.5 h-3.5 ${accentColor} shrink-0`} />}
      </div>

      <div className="flex items-baseline justify-between mt-1">
        <div className="text-xl font-bold font-mono text-slate-100 tracking-tight">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </div>

        {delta !== undefined && (
          <div className="flex items-center space-x-1 text-[10px] font-mono shrink-0">
            {delta > 0 ? (
              <span className="text-red-400 flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" />+{delta}
              </span>
            ) : delta < 0 ? (
              <span className="text-emerald-400 flex items-center">
                <TrendingDown className="w-3 h-3 mr-0.5" />{delta}
              </span>
            ) : (
              <span className="text-slate-400 flex items-center">
                <Minus className="w-3 h-3 mr-0.5" />0
              </span>
            )}
            <span className="text-slate-400 hidden sm:inline text-[9px]">{deltaLabel}</span>
          </div>
        )}

        {subValue && (
          <div className="text-[10px] font-mono text-slate-400">
            {subValue}
          </div>
        )}
      </div>
    </div>
  );
};
