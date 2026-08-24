import React from 'react';
import { PriorityLevel, ThermalClassification } from '../../api/types';
import { getPriorityColorClasses } from '../../utils/formatters';

interface PriorityBadgeProps {
  level: PriorityLevel | string;
  size?: 'sm' | 'md';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ level, size = 'sm' }) => {
  const colors = getPriorityColorClasses(level);
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center space-x-1.5 rounded font-mono font-semibold uppercase tracking-wider ${colors.badge} ${sizeClasses}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`}></span>
      <span>{level}</span>
    </span>
  );
};

interface ClassificationBadgeProps {
  classification: ThermalClassification | string;
  confidence?: number;
  size?: 'sm' | 'md';
}

export const ClassificationBadge: React.FC<ClassificationBadgeProps> = ({
  classification,
  confidence,
  size = 'sm'
}) => {
  let badgeStyle = 'bg-slate-800 text-slate-300 border-slate-700';
  let dotStyle = 'bg-slate-400';

  switch (classification) {
    case 'Industrial Fire':
      badgeStyle = 'bg-red-950/80 text-red-300 border-red-800/80';
      dotStyle = 'bg-red-500';
      break;
    case 'Industrial Thermal Source':
      badgeStyle = 'bg-orange-950/80 text-orange-300 border-orange-800/80';
      dotStyle = 'bg-orange-400';
      break;
    case 'Persistent Thermal Source':
      badgeStyle = 'bg-sky-950/80 text-sky-300 border-sky-800/80';
      dotStyle = 'bg-sky-400';
      break;
    case 'Agricultural / Biomass':
      badgeStyle = 'bg-emerald-950/80 text-emerald-300 border-emerald-800/80';
      dotStyle = 'bg-emerald-400';
      break;
    case 'Uncertain / Gas Flare':
      badgeStyle = 'bg-purple-950/80 text-purple-300 border-purple-800/80';
      dotStyle = 'bg-purple-400';
      break;
  }

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center space-x-1.5 rounded border font-mono tracking-tight ${badgeStyle} ${sizeClasses}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`}></span>
      <span>{classification}</span>
      {confidence !== undefined && (
        <span className="text-[9px] opacity-75 ml-1">({confidence.toFixed(1)}%)</span>
      )}
    </span>
  );
};
