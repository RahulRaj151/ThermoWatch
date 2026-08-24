import React, { useState } from 'react';
import { ThermalIncident } from '../../api/types';
import { formatCoordinates } from '../../utils/geo';
import { formatFRP, formatTemperature } from '../../utils/formatters';
import { Satellite, Eye, Layers, Compass, Crosshair } from 'lucide-react';

interface SatelliteOverlayProps {
  incident: ThermalIncident;
}

export const SatelliteOverlay: React.FC<SatelliteOverlayProps> = ({ incident }) => {
  const [viewMode, setViewMode] = useState<'optical' | 'thermal' | 'osm' | 'combined'>('combined');

  return (
    <div className="bg-background-surface border border-border-subtle rounded p-4 text-slate-200">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between border-b border-border-subtle pb-3 mb-4 gap-2">
        <div className="flex items-center space-x-2">
          <Satellite className="w-4 h-4 text-sky-400" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
            SATELLITE & MULTI-SPECTRAL CONTEXT VIEWER
          </h3>
        </div>

        {/* View Mode Selector */}
        <div className="flex items-center space-x-1 bg-background-deep p-0.5 rounded border border-border-subtle text-[11px] font-mono">
          <button
            onClick={() => setViewMode('optical')}
            className={`px-2.5 py-1 rounded transition-colors ${
              viewMode === 'optical'
                ? 'bg-sky-950 text-sky-300 border border-sky-700/80 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Satellite
          </button>
          <button
            onClick={() => setViewMode('thermal')}
            className={`px-2.5 py-1 rounded transition-colors ${
              viewMode === 'thermal'
                ? 'bg-orange-950 text-orange-300 border border-orange-700/80 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Thermal IR
          </button>
          <button
            onClick={() => setViewMode('osm')}
            className={`px-2.5 py-1 rounded transition-colors ${
              viewMode === 'osm'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/80 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            OSM Vectors
          </button>
          <button
            onClick={() => setViewMode('combined')}
            className={`px-2.5 py-1 rounded transition-colors ${
              viewMode === 'combined'
                ? 'bg-purple-950 text-purple-300 border border-purple-700/80 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Combined
          </button>
        </div>
      </div>

      {/* Visual Canvas / Sensor Simulation Area */}
      <div className="relative w-full h-64 bg-slate-950 rounded border border-border-subtle overflow-hidden flex items-center justify-center select-none font-mono">
        {/* Background Visual Layer */}
        {viewMode === 'optical' && (
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] bg-slate-900 opacity-90">
            <div className="absolute inset-0 flex items-center justify-center text-[11px] text-slate-400">
              [ High-Resolution Multispectral Optical Imagery (Copernicus Sentinel-2 / Landsat-9) ]
            </div>
          </div>
        )}

        {viewMode === 'thermal' && (
          <div className="absolute inset-0 bg-slate-950 flex items-center justify-center">
            {/* Heat gradient glow */}
            <div className="w-48 h-48 rounded-full bg-gradient-to-r from-red-600/30 via-orange-500/40 to-amber-400/20 blur-xl"></div>
            <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
          </div>
        )}

        {viewMode === 'osm' && (
          <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
            <svg className="w-full h-full opacity-60">
              <rect x="20%" y="25%" width="60%" height="50%" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 2" />
              <circle cx="50%" cy="50%" r="60" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#334155" strokeWidth="1" />
              <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#334155" strokeWidth="1" />
            </svg>
          </div>
        )}

        {viewMode === 'combined' && (
          <div className="absolute inset-0 bg-slate-900">
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]"></div>
            {/* Heat gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-orange-600/20 blur-xl"></div>
            <svg className="absolute inset-0 w-full h-full">
              <rect x="25%" y="20%" width="50%" height="60%" fill="rgba(56, 189, 248, 0.06)" stroke="#0284c7" strokeWidth="1.5" />
              <line x1="50%" y1="50%" x2="70%" y2="35%" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 3" />
            </svg>
          </div>
        )}

        {/* Center Target Crosshair & HUD */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <Crosshair className="w-10 h-10 text-orange-400 animate-pulse" />
            <div className="absolute w-2 h-2 rounded-full bg-red-500"></div>
          </div>
          <div className="mt-2 px-2 py-0.5 bg-background-deep/90 border border-slate-700 rounded text-[10px] text-slate-200">
            LAT: {incident.latitude.toFixed(4)}° | LON: {incident.longitude.toFixed(4)}°
          </div>
        </div>

        {/* Facility Boundary Tag (Top Left of viewer) */}
        <div className="absolute top-2 left-2 z-10 bg-background-deep/80 backdrop-blur-sm border border-border-subtle px-2 py-1 rounded text-[10px]">
          <div className="text-slate-400">OSM FACILITY BOUNDARY:</div>
          <div className="text-sky-300 font-bold truncate max-w-[200px]">{incident.nearestFacility.name}</div>
        </div>

        {/* HUD Sensor Readout (Bottom Right) */}
        <div className="absolute bottom-2 right-2 z-10 bg-background-deep/80 backdrop-blur-sm border border-border-subtle px-2 py-1 rounded text-[10px] text-right">
          <div>BAND I4: <span className="text-orange-400 font-bold">{formatTemperature(incident.brightnessTemp4, false)}</span></div>
          <div>BAND I5: <span className="text-slate-300">{formatTemperature(incident.brightnessTemp11, false)}</span></div>
          <div>ΔT: <span className="text-sky-400 font-bold">+{(incident.brightnessTemp4 - incident.brightnessTemp11).toFixed(1)} K</span></div>
        </div>

        {/* Coordinate HUD (Bottom Left) */}
        <div className="absolute bottom-2 left-2 z-10 text-[9px] text-slate-400">
          SCAN ANGLE: {incident.scanAngle.toFixed(1)}° | TRACK: {incident.trackAngle.toFixed(1)}° | CLOUD: {incident.satelliteContext.cloudCoverPercent}%
        </div>
      </div>

      {/* Sensor Meta footer */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-2 border-t border-border-subtle text-[11px] font-mono text-slate-400">
        <div>
          <span className="text-slate-400">PLATFORM: </span>
          <span className="text-slate-200 font-bold">{incident.satellite}</span>
        </div>
        <div>
          <span className="text-slate-400">INSTRUMENT: </span>
          <span className="text-slate-200 font-bold">{incident.instrument} (375m)</span>
        </div>
        <div>
          <span className="text-slate-400">SOLAR ZENITH: </span>
          <span className="text-slate-200 font-bold">{incident.satelliteContext.solarZenithAngle.toFixed(1)}°</span>
        </div>
        <div>
          <span className="text-slate-400">FRP DENSITY: </span>
          <span className="text-orange-400 font-bold">{formatFRP(incident.frp)}</span>
        </div>
      </div>
    </div>
  );
};
