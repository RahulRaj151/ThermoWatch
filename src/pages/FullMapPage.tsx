import React, { useState, useEffect } from 'react';
import { useFilters } from '../context/FilterContext';
import { fetchThermalIncidents } from '../api/incidents';
import { fetchFacilities } from '../api/facilities';
import { ThermalIncident, IndustrialFacility } from '../api/types';
import { GeoMap } from '../components/map/GeoMap';
import { PriorityBadge, ClassificationBadge } from '../components/common/StatusBadge';
import { formatFRP, formatCoordinates } from '../utils/formatters';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Flame,
  Factory,
  Search,
  ExternalLink,
  ChevronRight,
  Maximize2,
  SlidersHorizontal,
  ChevronLeft
} from 'lucide-react';

export const FullMapPage: React.FC = () => {
  const { filters } = useFilters();
  const navigate = useNavigate();

  const [incidents, setIncidents] = useState<ThermalIncident[]>([]);
  const [facilities, setFacilities] = useState<IndustrialFacility[]>([]);
  const [selectedIncident, setSelectedIncident] = useState<ThermalIncident | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function load() {
      try {
        const [incData, facData] = await Promise.all([
          fetchThermalIncidents(filters),
          fetchFacilities()
        ]);
        setIncidents(incData);
        setFacilities(facData);
      } catch (err) {
        console.error('Error loading map data:', err);
      }
    }
    load();
  }, [filters]);

  const filteredIncidents = incidents.filter((inc) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      inc.id.toLowerCase().includes(q) ||
      inc.regionName.toLowerCase().includes(q) ||
      inc.nearestFacility.name.toLowerCase().includes(q) ||
      inc.classification.toLowerCase().includes(q)
    );
  });

  return (
    <div className="relative h-[calc(100vh-80px)] w-full overflow-hidden rounded border border-border-subtle flex">
      {/* Full-Screen Map Container */}
      <div className="flex-1 h-full relative">
        <GeoMap
          incidents={filteredIncidents}
          facilities={facilities}
          selectedIncidentId={selectedIncident?.id}
          onSelectIncident={setSelectedIncident}
          className="w-full h-full rounded-none"
        />

        {/* Floating Sidebar Toggle Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute top-3 right-3 z-20 p-2 bg-background-deep/90 hover:bg-background-hover backdrop-blur-sm border border-border-subtle rounded text-slate-300 font-mono text-xs flex items-center space-x-1.5 shadow-panel"
        >
          {sidebarOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          <span>{sidebarOpen ? 'HIDE PANEL' : 'INSPECT QUEUE'}</span>
        </button>
      </div>

      {/* Slide-out Geospatial Inspection Sidebar */}
      {sidebarOpen && (
        <div className="w-80 h-full bg-background-surface border-l border-border-subtle flex flex-col z-20 transition-all duration-200">
          {/* Header */}
          <div className="p-3 border-b border-border-subtle bg-background-deep flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-sky-400" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
                GIS SPATIAL ENTITIES
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              {filteredIncidents.length} PLOTTED
            </span>
          </div>

          {/* Quick Search */}
          <div className="p-2.5 border-b border-border-subtle">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search map anomalies & facilities..."
                className="w-full pl-8 pr-3 py-1.5 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-slate-200 text-xs font-mono outline-none"
              />
            </div>
          </div>

          {/* Selected Item Preview (if selected) */}
          {selectedIncident && (
            <div className="p-3 bg-sky-950/30 border-b border-sky-800/80">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-mono font-bold text-sky-300">
                  SELECTED: #{selectedIncident.id}
                </span>
                <PriorityBadge level={selectedIncident.priorityLevel} size="sm" />
              </div>
              <div className="text-xs text-slate-200 font-medium mb-1 truncate">
                {selectedIncident.classification}
              </div>
              <div className="text-[11px] font-mono text-slate-400 mb-2">
                FRP: <strong className="text-orange-400">{formatFRP(selectedIncident.peakFrp)}</strong> | Conf: {selectedIncident.aiConfidence.toFixed(1)}%
              </div>
              <Link
                to={`/incidents/${selectedIncident.id}`}
                className="block text-center py-1 bg-sky-900 hover:bg-sky-800 border border-sky-600/80 text-sky-200 rounded font-mono text-xs transition-colors"
              >
                OPEN INCIDENT FORENSICS &rarr;
              </Link>
            </div>
          )}

          {/* List of Incidents */}
          <div className="flex-1 overflow-y-auto divide-y divide-border-subtle">
            {filteredIncidents.map((inc) => (
              <div
                key={inc.id}
                onClick={() => setSelectedIncident(inc)}
                className={`p-2.5 cursor-pointer hover:bg-background-hover/70 transition-colors ${
                  selectedIncident?.id === inc.id
                    ? 'bg-sky-950/40 border-l-2 border-sky-400'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-bold text-sky-400">
                    #{inc.id}
                  </span>
                  <PriorityBadge level={inc.priorityLevel} size="sm" />
                </div>
                <div className="text-[11px] text-slate-200 truncate mb-1">
                  {inc.nearestFacility.name}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>{inc.persistenceDays}d persistence</span>
                  <span className="text-orange-400 font-bold">{formatFRP(inc.peakFrp)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Footnote */}
          <div className="p-2.5 border-t border-border-subtle bg-background-deep text-[10px] font-mono text-slate-400 text-center">
            Click any pin to inspect telemetry & zoom to coordinates.
          </div>
        </div>
      )}
    </div>
  );
};
