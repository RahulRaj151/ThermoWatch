import React, { useState, useEffect } from 'react';
import { fetchFacilities } from '../api/facilities';
import { IndustrialFacility } from '../api/types';
import { formatCoordinates, formatFRP } from '../utils/formatters';
import {
  Factory,
  Search,
  MapPin,
  ExternalLink,
  Flame,
  ShieldAlert,
  Building,
  CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const FacilitiesPage: React.FC = () => {
  const navigate = useNavigate();
  const [facilities, setFacilities] = useState<IndustrialFacility[]>([]);
  const [search, setSearch] = useState<string>('');
  const [category, setCategory] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await fetchFacilities(search, category);
        setFacilities(data);
      } catch (err) {
        console.error('Error fetching facilities:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [search, category]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <Factory className="w-5 h-5 text-sky-400" />
            <h1 className="text-base font-mono font-bold uppercase tracking-wider text-slate-100">
              OPENSTREETMAP INDUSTRIAL FACILITY REGISTRY
            </h1>
          </div>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Geospatial registry of monitored heavy industrial complexes, thermal power stations, and petrochemical refineries.
          </p>
        </div>

        <div className="text-xs font-mono text-slate-400">
          Total Monitored: <span className="text-sky-400 font-bold">8,421 Facilities</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-background-surface border border-border-subtle rounded p-3 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search facility by name, operator, district, state..."
            className="w-full pl-8 pr-3 py-1.5 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-slate-200 text-xs font-mono outline-none"
          />
        </div>

        <div className="min-w-[180px]">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by facility category"
            className="w-full px-2.5 py-1.5 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-slate-200 text-xs font-mono outline-none"
          >
            <option value="all">Category: All Sectors</option>
            <option value="Heavy Industrial">Heavy Industrial (Steel/Metals)</option>
            <option value="Power Generation">Power Generation (Thermal Coal)</option>
            <option value="Chemical">Chemical & Refining</option>
          </select>
        </div>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {facilities.map((fac) => (
          <div
            key={fac.id}
            className="bg-background-surface border border-border-subtle hover:border-slate-700 rounded p-4 flex flex-col justify-between transition-colors"
          >
            <div>
              {/* Top Tag & Status */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-sky-400 font-bold">
                  {fac.id}
                </span>
                <span
                  className={`text-[9px] font-mono px-2 py-0.5 rounded border uppercase ${
                    fac.riskStatus === 'CRITICAL_WATCH'
                      ? 'bg-red-950/80 text-red-300 border-red-800'
                      : fac.riskStatus === 'ELEVATED'
                      ? 'bg-orange-950/80 text-orange-300 border-orange-800'
                      : 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                  }`}
                >
                  {fac.riskStatus.replace('_', ' ')}
                </span>
              </div>

              {/* Facility Name & Operator */}
              <h3 className="font-bold text-sm text-slate-100 mb-1 leading-snug">
                {fac.name}
              </h3>
              <div className="text-xs text-slate-400 font-sans mb-3">
                Operator: <span className="text-slate-200 font-medium">{fac.operator}</span>
              </div>

              {/* Specs & Metrics */}
              <div className="space-y-1.5 text-xs font-mono bg-background-deep p-2.5 rounded border border-border-subtle mb-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Sector</span>
                  <span className="text-slate-200 font-sans">{fac.sector}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Location</span>
                  <span className="text-slate-200">{fac.district}, {fac.state}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">OSM Coordinates</span>
                  <span className="text-sky-300 font-mono text-[11px]">
                    {formatCoordinates(fac.latitude, fac.longitude)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-800/80 pt-1">
                  <span className="text-slate-400">Associated Anomalies (30d)</span>
                  <span className="text-orange-400 font-bold">{fac.totalAssociatedAnomalies30d} events</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Max Historical FRP</span>
                  <span className="text-red-400 font-bold">{formatFRP(fac.maxHistoricalFrp)}</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2 border-t border-border-subtle flex items-center justify-between text-xs font-mono">
              <span className="text-[10px] text-slate-400">
                OSM: {fac.osmId}
              </span>
              <button
                onClick={() => navigate(`/map?search=${encodeURIComponent(fac.name)}`)}
                className="px-2.5 py-1 bg-sky-950 hover:bg-sky-900 border border-sky-700/80 text-sky-300 rounded flex items-center space-x-1 transition-colors"
              >
                <span>View On Map</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
