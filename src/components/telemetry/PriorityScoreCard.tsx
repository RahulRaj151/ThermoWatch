import React from 'react';
import { PriorityLevel, PriorityScoreBreakdown } from '../../api/types';
import { getPriorityColorClasses } from '../../utils/formatters';
import { ShieldAlert, Info } from 'lucide-react';

interface PriorityScoreCardProps {
  score: number;
  level: PriorityLevel;
  breakdown: PriorityScoreBreakdown;
}

export const PriorityScoreCard: React.FC<PriorityScoreCardProps> = ({
  score,
  level,
  breakdown
}) => {
  const colors = getPriorityColorClasses(level);

  const factorItems = [
    { label: 'Thermal Radiative Intensity', value: breakdown.intensityScore, desc: 'FRP power & brightness temp delta' },
    { label: 'Temporal Persistence', value: breakdown.persistenceScore, desc: 'Multi-day continuous observation count' },
    { label: 'Industrial Proximity Weight', value: breakdown.proximityScore, desc: 'Distance buffer to OSM facility polygon' },
    { label: 'Recurrence Frequency', value: breakdown.recurrenceScore, desc: '90-day repeat anomaly frequency' },
    { label: 'Historical Severity Baseline', value: breakdown.historicalRiskScore, desc: 'Plant historical variance & permit baseline' },
  ];

  return (
    <div className="bg-background-surface border border-border-subtle rounded p-4 text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="w-4 h-4 text-orange-400" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
            AI-DERIVED PRIORITY SCORE
          </h3>
        </div>
        <div className={`px-2 py-0.5 rounded font-mono text-xs font-bold uppercase border ${colors.badge}`}>
          {level} PRIORITY
        </div>
      </div>

      {/* Main Score Gauge */}
      <div className="flex items-center justify-between bg-background-deep p-3 rounded border border-border-subtle mb-4">
        <div>
          <div className="text-[10px] font-mono text-slate-400 uppercase">
            COMPUTED PRIORITY INDEX
          </div>
          <div className="text-3xl font-bold font-mono text-slate-100 tracking-tight flex items-baseline space-x-2">
            <span>{score}</span>
            <span className="text-xs font-normal text-slate-400">/ 100</span>
          </div>
        </div>

        <div className="w-36">
          <div className="flex justify-between text-[9px] font-mono text-slate-400 mb-1">
            <span>LOW</span>
            <span>MED</span>
            <span>HIGH</span>
            <span>CRIT</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden flex">
            <div
              className={`h-full ${
                score >= 90
                  ? 'bg-red-500'
                  : score >= 75
                  ? 'bg-orange-500'
                  : score >= 50
                  ? 'bg-amber-400'
                  : 'bg-emerald-400'
              }`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>
      </div>

      {/* Interpretable Factor Bars */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400">
          FACTOR DECOMPOSITION
        </div>

        {factorItems.map((factor, idx) => (
          <div key={idx} className="bg-background-deep/60 p-2 rounded border border-slate-800/80">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-slate-300">{factor.label}</span>
              <span className="font-mono text-xs text-slate-200 font-bold">
                {factor.value} <span className="text-[10px] text-slate-400 font-normal">/ 100</span>
              </span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-1">
              <div
                className="h-full bg-sky-400 rounded-full"
                style={{ width: `${factor.value}%` }}
              />
            </div>
            <div className="text-[10px] text-slate-400 font-mono">{factor.desc}</div>
          </div>
        ))}
      </div>

      {/* Technical Disclaimer Notice from Spec */}
      <div className="mt-4 pt-3 border-t border-border-subtle flex items-start space-x-2 text-[10px] text-slate-400 bg-background-deep p-2 rounded">
        <Info className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
        <span className="leading-tight font-sans">
          <strong>Notice:</strong> This score represents an algorithmic operational prioritization metric computed for analyst triage efficiency. It is not a statutory government risk declaration.
        </span>
      </div>
    </div>
  );
};
