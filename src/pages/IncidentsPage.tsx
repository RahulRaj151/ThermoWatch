import React, { useState, useEffect } from 'react';
import { useFilters } from '../context/FilterContext';
import { fetchThermalIncidents } from '../api/incidents';
import { ThermalIncident } from '../api/types';
import { IncidentsTable } from '../components/table/IncidentsTable';
import { FilterBar } from '../components/common/FilterBar';
import { Flame, ShieldAlert, Clock, Factory } from 'lucide-react';

export const IncidentsPage: React.FC = () => {
  const { filters } = useFilters();
  const [incidents, setIncidents] = useState<ThermalIncident[]>([]);
  const [selectedIncident, setSelectedIncident] = useState<ThermalIncident | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await fetchThermalIncidents(filters);
        setIncidents(data);
      } catch (err) {
        console.error('Error fetching incidents:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [filters]);

  const criticalCount = incidents.filter((i) => i.priorityLevel === 'CRITICAL').length;
  const highCount = incidents.filter((i) => i.priorityLevel === 'HIGH').length;
  const industrialCount = incidents.filter(
    (i) => i.classification === 'Industrial Fire' || i.classification === 'Industrial Thermal Source'
  ).length;
  const persistentCount = incidents.filter((i) => i.persistenceDays > 3).length;

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <Flame className="w-5 h-5 text-sky-400" />
            <h1 className="text-base font-mono font-bold uppercase tracking-wider text-slate-100">
              THERMAL INCIDENT INVESTIGATION REGISTER
            </h1>
          </div>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Analyst triage console for satellite-detected anomalies, persistence tracking, and facility correlation.
          </p>
        </div>

        {/* Quick Tally Chips */}
        <div className="flex items-center space-x-2 text-[11px] font-mono">
          <div className="px-2.5 py-1 rounded bg-red-950/70 border border-red-800 text-red-300 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span>{criticalCount} CRITICAL</span>
          </div>
          <div className="px-2.5 py-1 rounded bg-orange-950/70 border border-orange-800 text-orange-300 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
            <span>{highCount} HIGH</span>
          </div>
          <div className="px-2.5 py-1 rounded bg-sky-950/70 border border-sky-800 text-sky-300 flex items-center space-x-1.5">
            <Factory className="w-3.5 h-3.5" />
            <span>{industrialCount} INDUSTRIAL</span>
          </div>
          <div className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 flex items-center space-x-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{persistentCount} PERSISTENT (&gt;3d)</span>
          </div>
        </div>
      </div>

      {/* Global Filter Bar */}
      <FilterBar />

      {/* Analyst Grid */}
      <IncidentsTable
        incidents={incidents}
        selectedId={selectedIncident?.id}
        onSelectIncident={setSelectedIncident}
      />
    </div>
  );
};
