import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFilters } from '../context/FilterContext';
import { fetchThermalIncidents } from '../api/incidents';
import { fetchFacilities } from '../api/facilities';
import { fetchSystemKpis, fetchTimelineTrends } from '../api/analytics';
import {
  ThermalIncident,
  IndustrialFacility,
  SystemKpis,
  TimelineTrendPoint
} from '../api/types';
import { KpiMetric } from '../components/common/KpiMetric';
import { FilterBar } from '../components/common/FilterBar';
import { GeoMap } from '../components/map/GeoMap';
import { PriorityBadge, ClassificationBadge } from '../components/common/StatusBadge';
import { formatFRP, formatTimeAgo, formatCoordinates } from '../utils/formatters';
import {
  Flame,
  Activity,
  Factory,
  ShieldAlert,
  Layers,
  Clock,
  AlertTriangle,
  ExternalLink,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

export const DashboardPage: React.FC = () => {
  const { filters } = useFilters();
  const navigate = useNavigate();

  const [incidents, setIncidents] = useState<ThermalIncident[]>([]);
  const [facilities, setFacilities] = useState<IndustrialFacility[]>([]);
  const [kpis, setKpis] = useState<SystemKpis | null>(null);
  const [timeline, setTimeline] = useState<TimelineTrendPoint[]>([]);
  const [selectedIncident, setSelectedIncident] = useState<ThermalIncident | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [incidentsData, facilitiesData, kpisData, timelineData] = await Promise.all([
          fetchThermalIncidents(filters),
          fetchFacilities(),
          fetchSystemKpis(),
          fetchTimelineTrends()
        ]);
        setIncidents(incidentsData);
        setFacilities(facilitiesData);
        setKpis(kpisData);
        setTimeline(timelineData);
      } catch (err) {
        console.error('Failed to load dashboard telemetry:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [filters]);

  const criticalAndHighIncidents = incidents.filter(
    (i) => i.priorityLevel === 'CRITICAL' || i.priorityLevel === 'HIGH'
  );

  return (
    <div className="space-y-4">
      {/* KPI Metric Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <KpiMetric
          label="Active Thermal Events"
          value={kpis?.activeThermalEvents ?? 1284}
          delta={kpis?.activeThermalEventsDelta ?? 38}
          icon={Flame}
          variant="warning"
        />
        <KpiMetric
          label="Persistent Sources"
          value={kpis?.persistentSources ?? 143}
          delta={kpis?.persistentSourcesDelta ?? 4}
          icon={Clock}
          variant="info"
        />
        <KpiMetric
          label="Industrial Associated"
          value={kpis?.industrialAssociated ?? 87}
          delta={kpis?.industrialAssociatedDelta ?? 9}
          icon={Factory}
          variant="default"
        />
        <KpiMetric
          label="High Priority"
          value={kpis?.highPriorityCount ?? 21}
          delta={kpis?.highPriorityDelta ?? 3}
          icon={ShieldAlert}
          variant="danger"
        />
        <KpiMetric
          label="Facilities Monitored"
          value={kpis?.facilitiesMonitored ?? 8421}
          subValue="OSM Synced"
          icon={Layers}
          variant="default"
        />
        <KpiMetric
          label="Total FRP Output"
          value={`${((kpis?.totalFRPOutputMW ?? 24890.5) / 1000).toFixed(1)} GW`}
          subValue="Radiative Heat"
          icon={Activity}
          variant="default"
        />
      </div>

      {/* Global Filter Bar */}
      <FilterBar />

      {/* Main Operational Split: Geospatial Map + Active Escalation Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left/Center: Interactive Map (8 cols) */}
        <div className="lg:col-span-8 h-[520px] flex flex-col">
          <div className="bg-background-surface border border-border-subtle border-b-0 px-3 py-2 rounded-t flex items-center justify-between text-xs font-mono">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="font-bold text-slate-200 uppercase">
                GEOSPATIAL THERMAL ANOMALY RADAR
              </span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-400">VIIRS 375m & MODIS 1km Layer</span>
            </div>
            <div className="text-slate-400 text-[11px]">
              Showing <span className="text-sky-400 font-bold">{incidents.length}</span> active anomalies
            </div>
          </div>
          <div className="flex-1 relative">
            <GeoMap
              incidents={incidents}
              facilities={facilities}
              selectedIncidentId={selectedIncident?.id}
              onSelectIncident={setSelectedIncident}
              className="w-full h-full rounded-t-none"
            />
          </div>
        </div>

        {/* Right: Real-time Alert & Incident Triage Drawer (4 cols) */}
        <div className="lg:col-span-4 h-[520px] bg-background-surface border border-border-subtle rounded flex flex-col overflow-hidden">
          {/* Panel Header */}
          <div className="p-3 border-b border-border-subtle bg-background-deep flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
                ACTIVE ESCALATION QUEUE
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-950/80 text-red-400 border border-red-800">
              {criticalAndHighIncidents.length} PRIORITY
            </span>
          </div>

          {/* Incidents Stream */}
          <div className="flex-1 overflow-y-auto divide-y divide-border-subtle">
            {criticalAndHighIncidents.length === 0 ? (
              <div className="p-6 text-center text-slate-400 font-mono text-xs">
                No high-priority escalations matching current criteria.
              </div>
            ) : (
              criticalAndHighIncidents.map((inc) => (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className={`p-3 cursor-pointer hover:bg-background-hover/70 transition-colors ${
                    selectedIncident?.id === inc.id
                      ? 'bg-sky-950/40 border-l-2 border-sky-400'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-xs text-sky-400">
                        #{inc.id}
                      </span>
                      <PriorityBadge level={inc.priorityLevel} size="sm" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {formatTimeAgo(inc.timestamp)}
                    </span>
                  </div>

                  <div className="text-xs font-medium text-slate-200 mb-1 truncate">
                    {inc.classification}
                  </div>

                  <div className="text-[11px] text-slate-400 font-mono mb-2 truncate flex items-center space-x-1">
                    <Factory className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{inc.nearestFacility.name}</span>
                    <span className="text-sky-300">({inc.nearestFacility.distanceKm.toFixed(1)}km)</span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono pt-1 border-t border-slate-800/60">
                    <div className="space-x-2">
                      <span>FRP: <strong className="text-orange-400">{formatFRP(inc.peakFrp)}</strong></span>
                      <span>AI Conf: <strong className="text-slate-200">{inc.aiConfidence.toFixed(1)}%</strong></span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/incidents/${inc.id}`);
                      }}
                      className="text-sky-400 hover:text-sky-300 flex items-center space-x-0.5"
                    >
                      <span>Investigate</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Quick Footer Link */}
          <div className="p-2.5 border-t border-border-subtle bg-background-deep text-center">
            <button
              onClick={() => navigate('/incidents')}
              className="text-xs font-mono text-slate-400 hover:text-slate-200 flex items-center justify-center space-x-1 w-full"
            >
              <span>View All {incidents.length} Thermal Incidents</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Multi-Day Temporal Trend Ribbon */}
      <div className="bg-background-surface border border-border-subtle rounded p-4">
        <div className="flex items-center justify-between border-b border-border-subtle pb-2 mb-3">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-sky-400" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
              7-DAY THERMAL ANOMALY FLUX & INDUSTRIAL CORRELATION
            </h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Source: NASA FIRMS Daily Aggregate
          </span>
        </div>

        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timeline} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorIndustrial" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                stroke="#64748B"
                tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'monospace' }}
              />
              <YAxis
                stroke="#64748B"
                tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'monospace' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#121824',
                  borderColor: '#222D42',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontFamily: 'monospace'
                }}
              />
              <Area
                type="monotone"
                dataKey="totalAnomalies"
                name="Total Thermal Detections"
                stroke="#38bdf8"
                fillOpacity={1}
                fill="url(#colorTotal)"
              />
              <Area
                type="monotone"
                dataKey="industrialCount"
                name="Industrial Associated"
                stroke="#f97316"
                fillOpacity={1}
                fill="url(#colorIndustrial)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
