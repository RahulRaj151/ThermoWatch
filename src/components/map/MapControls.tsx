import React from 'react';
import { Layers, Flame, Factory, Eye, EyeOff, Satellite, Map as MapIcon } from 'lucide-react';

interface MapControlsProps {
  mapStyle: 'dark' | 'satellite';
  onToggleMapStyle: (style: 'dark' | 'satellite') => void;
  showHeatmap: boolean;
  onToggleHeatmap: () => void;
  showFacilities: boolean;
  onToggleFacilities: () => void;
  showBuffers: boolean;
  onToggleBuffers: () => void;
}

export const MapControls: React.FC<MapControlsProps> = ({
  mapStyle,
  onToggleMapStyle,
  showHeatmap,
  onToggleHeatmap,
  showFacilities,
  onToggleFacilities,
  showBuffers,
  onToggleBuffers,
}) => {
  return (
    <div className="bg-background-deep/95 backdrop-blur-sm border border-border-subtle rounded p-2 text-xs font-mono flex flex-col space-y-1.5 shadow-panel select-none">
      <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider px-1 pb-1 border-b border-border-subtle flex items-center justify-between">
        <span className="flex items-center space-x-1">
          <Layers className="w-3 h-3 text-sky-400" />
          <span>GIS LAYERS</span>
        </span>
      </div>

      {/* Basemap Switcher */}
      <div className="grid grid-cols-2 gap-1 p-0.5 bg-background-surface rounded border border-border-subtle">
        <button
          onClick={() => onToggleMapStyle('dark')}
          className={`flex items-center justify-center space-x-1 py-1 px-2 rounded text-[10px] transition-colors ${
            mapStyle === 'dark'
              ? 'bg-sky-950 text-sky-300 border border-sky-700/80 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <MapIcon className="w-3 h-3" />
          <span>DARK CARTO</span>
        </button>
        <button
          onClick={() => onToggleMapStyle('satellite')}
          className={`flex items-center justify-center space-x-1 py-1 px-2 rounded text-[10px] transition-colors ${
            mapStyle === 'satellite'
              ? 'bg-sky-950 text-sky-300 border border-sky-700/80 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Satellite className="w-3 h-3" />
          <span>SATELLITE</span>
        </button>
      </div>

      {/* Layer Toggles */}
      <div className="space-y-1 pt-1">
        {/* Heatmap Layer */}
        <button
          onClick={onToggleHeatmap}
          className={`w-full flex items-center justify-between px-2 py-1 rounded border text-[11px] transition-colors ${
            showHeatmap
              ? 'bg-orange-950/40 border-orange-800/80 text-orange-300'
              : 'bg-background-surface/80 border-border-subtle text-slate-400 hover:text-slate-200'
          }`}
        >
          <span className="flex items-center space-x-1.5">
            <Flame className="w-3 h-3 text-orange-400" />
            <span>FRP Heatmap</span>
          </span>
          {showHeatmap ? <Eye className="w-3 h-3 text-orange-400" /> : <EyeOff className="w-3 h-3" />}
        </button>

        {/* Facilities Layer */}
        <button
          onClick={onToggleFacilities}
          className={`w-full flex items-center justify-between px-2 py-1 rounded border text-[11px] transition-colors ${
            showFacilities
              ? 'bg-sky-950/40 border-sky-800/80 text-sky-300'
              : 'bg-background-surface/80 border-border-subtle text-slate-400 hover:text-slate-200'
          }`}
        >
          <span className="flex items-center space-x-1.5">
            <Factory className="w-3 h-3 text-sky-400" />
            <span>OSM Facilities</span>
          </span>
          {showFacilities ? <Eye className="w-3 h-3 text-sky-400" /> : <EyeOff className="w-3 h-3" />}
        </button>

        {/* 2km Facility Buffer */}
        <button
          onClick={onToggleBuffers}
          className={`w-full flex items-center justify-between px-2 py-1 rounded border text-[11px] transition-colors ${
            showBuffers
              ? 'bg-cyan-950/40 border-cyan-800/80 text-cyan-300'
              : 'bg-background-surface/80 border-border-subtle text-slate-400 hover:text-slate-200'
          }`}
        >
          <span className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-cyan-400 border-dashed inline-block"></span>
            <span>2km Proximity Buffer</span>
          </span>
          {showBuffers ? <Eye className="w-3 h-3 text-cyan-400" /> : <EyeOff className="w-3 h-3" />}
        </button>
      </div>
    </div>
  );
};
