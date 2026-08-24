import React from 'react';

export const MapLegend: React.FC = () => {
  return (
    <div className="bg-background-deep/90 backdrop-blur-sm border border-border-subtle rounded p-2.5 text-[11px] font-mono text-slate-300 shadow-panel select-none">
      <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-2 border-b border-border-subtle pb-1">
        ANOMALY SEVERITY & ENTITIES
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-red-300"></span>
          <span>Critical Fire</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 border border-orange-300"></span>
          <span>High Thermal</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-amber-200"></span>
          <span>Medium Anomaly</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-emerald-200"></span>
          <span>Low / Biomass</span>
        </div>
        <div className="flex items-center space-x-1.5 col-span-2 pt-1 border-t border-border-subtle mt-0.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-sky-500/20 border border-sky-400"></span>
          <span className="text-sky-300">OSM Industrial Facility (2km Buffer)</span>
        </div>
      </div>
    </div>
  );
};
