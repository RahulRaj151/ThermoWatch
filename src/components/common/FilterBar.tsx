import React, { useState } from 'react';
import { Search, Filter, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { useFilters } from '../../context/FilterContext';

interface FilterBarProps {
  compact?: boolean;
}

export const FilterBar: React.FC<FilterBarProps> = ({ compact = false }) => {
  const { filters, updateFilter, resetFilters } = useFilters();
  const [expanded, setExpanded] = useState(!compact);

  return (
    <div className="bg-background-surface border border-border-subtle rounded p-3 text-xs mb-4">
      {/* Primary Row: Search, Region, Classification, Priority, Toggle */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => updateFilter('searchQuery', e.target.value)}
            placeholder="Search Anomaly ID, Facility name, District, State..."
            className="w-full pl-8 pr-3 py-1.5 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-slate-200 placeholder-slate-400 text-xs font-mono outline-none"
          />
        </div>

        {/* Region Selector */}
        <div className="min-w-[140px]">
          <select
            value={filters.region}
            onChange={(e) => updateFilter('region', e.target.value)}
            aria-label="Filter by region"
            className="w-full px-2.5 py-1.5 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-slate-200 text-xs font-mono outline-none"
          >
            <option value="all">Region: All India</option>
            <option value="Chhattisgarh">Chhattisgarh (Korba)</option>
            <option value="Gujarat">Gujarat (Jamnagar/Hazira)</option>
            <option value="Odisha">Odisha (Angul/Paradip)</option>
            <option value="Jharkhand">Jharkhand (Jamshedpur)</option>
            <option value="Madhya Pradesh">Madhya Pradesh (Singrauli)</option>
            <option value="Karnataka">Karnataka (Bellary)</option>
            <option value="Andhra Pradesh">Andhra Pradesh (Vizag)</option>
            <option value="West Bengal">West Bengal (Haldia)</option>
          </select>
        </div>

        {/* Classification Selector */}
        <div className="min-w-[170px]">
          <select
            value={filters.classification}
            onChange={(e) => updateFilter('classification', e.target.value)}
            aria-label="Filter by classification"
            className="w-full px-2.5 py-1.5 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-slate-200 text-xs font-mono outline-none"
          >
            <option value="all">Class: All Types</option>
            <option value="Industrial Fire">Industrial Fire</option>
            <option value="Industrial Thermal Source">Industrial Thermal Source</option>
            <option value="Persistent Thermal Source">Persistent Thermal Source</option>
            <option value="Agricultural / Biomass">Agricultural / Biomass</option>
            <option value="Uncertain / Gas Flare">Uncertain / Gas Flare</option>
          </select>
        </div>

        {/* Priority Selector */}
        <div className="min-w-[130px]">
          <select
            value={filters.priority}
            onChange={(e) => updateFilter('priority', e.target.value)}
            aria-label="Filter by priority level"
            className="w-full px-2.5 py-1.5 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-slate-200 text-xs font-mono outline-none"
          >
            <option value="all">Priority: All</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>

        {/* Reset & Expand Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={resetFilters}
            className="p-1.5 bg-background-deep hover:bg-background-hover border border-border-subtle rounded text-slate-400 hover:text-slate-200 flex items-center space-x-1"
            title="Reset all filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden xl:inline text-[11px] font-mono">RESET</span>
          </button>

          <button
            onClick={() => setExpanded(!expanded)}
            className="px-2 py-1.5 bg-background-deep hover:bg-background-hover border border-border-subtle rounded text-slate-300 flex items-center space-x-1 font-mono text-[11px]"
          >
            <Filter className="w-3 h-3 text-sky-400" />
            <span>MORE</span>
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Expanded Advanced Row */}
      {expanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 mt-3 border-t border-border-subtle">
          {/* Min FRP Filter */}
          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>MIN FRP (MW):</span>
              <span className="text-sky-400 font-bold">{filters.minFRP} MW</span>
            </div>
            <input
              type="range"
              min="0"
              max="200"
              step="10"
              value={filters.minFRP}
              onChange={(e) => updateFilter('minFRP', Number(e.target.value))}
              className="w-full accent-sky-500 h-1 bg-background-deep rounded"
            />
          </div>

          {/* Min Persistence Days */}
          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>MIN PERSISTENCE:</span>
              <span className="text-sky-400 font-bold">{filters.minPersistence} days</span>
            </div>
            <input
              type="range"
              min="0"
              max="15"
              step="1"
              value={filters.minPersistence}
              onChange={(e) => updateFilter('minPersistence', Number(e.target.value))}
              className="w-full accent-sky-500 h-1 bg-background-deep rounded"
            />
          </div>

          {/* Satellite Platform */}
          <div>
            <div className="text-[11px] font-mono text-slate-400 mb-1">SATELLITE SENSOR:</div>
            <select
              value={filters.satellite}
              onChange={(e) => updateFilter('satellite', e.target.value)}
              aria-label="Filter by satellite sensor"
              className="w-full px-2 py-1 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-slate-200 text-xs font-mono outline-none"
            >
              <option value="all">All Constellation Satellites</option>
              <option value="SNPP-VIIRS">SNPP-VIIRS (375m)</option>
              <option value="NOAA-20-VIIRS">NOAA-20-VIIRS (375m)</option>
              <option value="Aqua-MODIS">Aqua-MODIS (1km)</option>
              <option value="Terra-MODIS">Terra-MODIS (1km)</option>
            </select>
          </div>

          {/* OSM Proximity Checkbox */}
          <div className="flex items-center space-x-2 pt-4">
            <label className="flex items-center space-x-2 cursor-pointer text-slate-300 text-xs font-mono select-none">
              <input
                type="checkbox"
                checked={filters.facilityProximityOnly}
                onChange={(e) => updateFilter('facilityProximityOnly', e.target.checked)}
                className="rounded bg-background-deep border-border-subtle text-sky-500 focus:ring-0"
              />
              <span>Within ≤2km OSM Industrial Facility</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
