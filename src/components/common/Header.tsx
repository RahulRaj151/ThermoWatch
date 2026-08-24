import React, { useState, useEffect } from 'react';
import { Radio, RefreshCw, Layers, ShieldCheck, Flame, Bell } from 'lucide-react';
import { useFilters } from '../../context/FilterContext';
import { isDemoModeActive } from '../../api/client';

export const Header: React.FC = () => {
  const { isLiveFeed, toggleLiveFeed } = useFilters();
  const [utcTime, setUtcTime] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const isDemo = isDemoModeActive();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(
        now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleManualSync = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <header className="h-13 bg-background-deep border-b border-border-subtle px-4 flex items-center justify-between select-none z-30 sticky top-0">
      {/* Left: Brand & Operational Title */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded bg-sky-950 border border-sky-600/60 flex items-center justify-center text-sky-400">
            <Flame className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-sm tracking-wider text-slate-100 uppercase">
                ThermoWatch
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                v1.4.2-GA
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono tracking-tight flex items-center space-x-1.5">
              <span>SIH26162</span>
              <span>•</span>
              <span>NASA FIRMS & OSM GEOSPATIAL INTELLIGENCE</span>
            </p>
          </div>
        </div>
      </div>

      {/* Middle: Active Satellite Sensor Constellation Status */}
      <div className="hidden lg:flex items-center space-x-4 bg-background-surface/80 px-3 py-1 rounded border border-border-subtle text-[11px] font-mono">
        <span className="text-slate-400 flex items-center space-x-1">
          <Layers className="w-3.5 h-3.5 text-slate-400" />
          <span>CONSTELLATION:</span>
        </span>
        <div className="flex items-center space-x-3">
          <span className="flex items-center space-x-1 text-emerald-400" title="SNPP VIIRS 375m - Nominal">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>SNPP-VIIRS</span>
          </span>
          <span className="flex items-center space-x-1 text-emerald-400" title="NOAA-20 VIIRS 375m - Nominal">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>NOAA-20</span>
          </span>
          <span className="flex items-center space-x-1 text-emerald-400" title="Aqua MODIS 1km - Nominal">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>AQUA-MODIS</span>
          </span>
          <span className="flex items-center space-x-1 text-emerald-400" title="Terra MODIS 1km - Nominal">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>TERRA-MODIS</span>
          </span>
        </div>
      </div>

      {/* Right: Operational Live/Demo Badges, UTC Clock, Refresh */}
      <div className="flex items-center space-x-3 text-xs">
        {/* Live/Demo Mode Indicator */}
        <button
          onClick={toggleLiveFeed}
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded border text-[11px] font-mono uppercase transition-colors ${
            isLiveFeed && !isDemo
              ? 'bg-emerald-950/70 border-emerald-700/80 text-emerald-300'
              : 'bg-amber-950/70 border-amber-700/80 text-amber-300'
          }`}
          title="Data feed source status"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isLiveFeed && !isDemo ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'
            }`}
          ></span>
          <span>{isLiveFeed && !isDemo ? 'LIVE FEED' : 'DEMO MODE'}</span>
        </button>

        {/* UTC Clock */}
        <div className="hidden sm:flex items-center space-x-1.5 font-mono text-[11px] bg-background-surface px-2.5 py-1 rounded border border-border-subtle text-slate-300">
          <Radio className="w-3 h-3 text-sky-400 animate-pulse" />
          <span>{utcTime || '2026-08-24 21:45:00 UTC'}</span>
        </div>

        {/* Manual Sync Button */}
        <button
          onClick={handleManualSync}
          disabled={isRefreshing}
          className="p-1.5 bg-background-surface hover:bg-background-hover border border-border-subtle rounded text-slate-300 hover:text-slate-100 transition-colors"
          title="Sync latest NASA FIRMS LANCE data"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-sky-400' : ''}`} />
        </button>

        {/* Security & System Clearance */}
        <div className="hidden xl:flex items-center space-x-1 text-[11px] text-slate-400 font-mono px-2 py-1 bg-background-surface rounded border border-border-subtle">
          <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
          <span>AGY-SEC-LEVEL-2</span>
        </div>
      </div>
    </header>
  );
};
