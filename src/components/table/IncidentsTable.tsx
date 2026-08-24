import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThermalIncident } from '../../api/types';
import { formatFRP, formatUtcDateTime, formatCoordinates } from '../../utils/formatters';
import { PriorityBadge, ClassificationBadge } from '../common/StatusBadge';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flame,
  Download
} from 'lucide-react';

interface IncidentsTableProps {
  incidents: ThermalIncident[];
  onSelectIncident?: (incident: ThermalIncident) => void;
  selectedId?: string | null;
}

type SortField = 'id' | 'timestamp' | 'frp' | 'aiConfidence' | 'persistenceDays' | 'distance' | 'priorityScore';
type SortOrder = 'asc' | 'desc';

export const IncidentsTable: React.FC<IncidentsTableProps> = ({
  incidents,
  onSelectIncident,
  selectedId
}) => {
  const navigate = useNavigate();
  const [sortField, setSortField] = useState<SortField>('priorityScore');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const sortedIncidents = useMemo(() => {
    return [...incidents].sort((a, b) => {
      let valA: any = a[sortField as keyof ThermalIncident];
      let valB: any = b[sortField as keyof ThermalIncident];

      if (sortField === 'distance') {
        valA = a.nearestFacility.distanceKm;
        valB = b.nearestFacility.distanceKm;
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [incidents, sortField, sortOrder]);

  const totalPages = Math.ceil(sortedIncidents.length / pageSize) || 1;
  const paginatedIncidents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedIncidents.slice(start, start + pageSize);
  }, [sortedIncidents, currentPage, pageSize]);

  const exportCSV = () => {
    const headers = [
      'ID',
      'UTC_Time',
      'Latitude',
      'Longitude',
      'Classification',
      'Confidence_Pct',
      'Persistence_Days',
      'FRP_MW',
      'Nearest_Facility',
      'Distance_KM',
      'Priority',
      'Priority_Score',
      'Status'
    ];
    const rows = incidents.map((inc) => [
      inc.id,
      inc.timestamp,
      inc.latitude,
      inc.longitude,
      `"${inc.classification}"`,
      inc.aiConfidence,
      inc.persistenceDays,
      inc.frp,
      `"${inc.nearestFacility.name}"`,
      inc.nearestFacility.distanceKm,
      inc.priorityLevel,
      inc.priorityScore,
      inc.operationalStatus
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `thermowatch_incidents_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3 h-3 text-slate-600" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp className="w-3 h-3 text-sky-400" />
    ) : (
      <ArrowDown className="w-3 h-3 text-sky-400" />
    );
  };

  return (
    <div className="bg-background-surface border border-border-subtle rounded overflow-hidden flex flex-col text-slate-200">
      {/* Table Header Bar */}
      <div className="p-3 border-b border-border-subtle flex flex-wrap items-center justify-between gap-2 bg-background-deep">
        <div className="flex items-center space-x-2">
          <Flame className="w-4 h-4 text-sky-400" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
            ANALYST INCIDENT INVESTIGATION REGISTER
          </h3>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
            {incidents.length} RECORDS
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={exportCSV}
            className="flex items-center space-x-1 px-2.5 py-1 bg-background-surface hover:bg-background-hover border border-border-subtle rounded text-[11px] font-mono text-slate-300 transition-colors"
          >
            <Download className="w-3 h-3 text-sky-400" />
            <span>EXPORT CSV</span>
          </button>
        </div>
      </div>

      {/* Responsive Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse font-sans">
          <thead>
            <tr className="bg-background-deep/80 border-b border-border-subtle text-[11px] font-mono uppercase text-slate-400 select-none">
              <th className="py-2.5 px-3 cursor-pointer" onClick={() => handleSort('id')}>
                <div className="flex items-center space-x-1">
                  <span>ID</span>
                  {renderSortIcon('id')}
                </div>
              </th>
              <th className="py-2.5 px-3 cursor-pointer" onClick={() => handleSort('timestamp')}>
                <div className="flex items-center space-x-1">
                  <span>TIME (UTC)</span>
                  {renderSortIcon('timestamp')}
                </div>
              </th>
              <th className="py-2.5 px-3">LOCATION</th>
              <th className="py-2.5 px-3">CLASSIFICATION</th>
              <th className="py-2.5 px-3 cursor-pointer" onClick={() => handleSort('aiConfidence')}>
                <div className="flex items-center space-x-1">
                  <span>CONF</span>
                  {renderSortIcon('aiConfidence')}
                </div>
              </th>
              <th className="py-2.5 px-3 cursor-pointer" onClick={() => handleSort('persistenceDays')}>
                <div className="flex items-center space-x-1">
                  <span>PERSIST</span>
                  {renderSortIcon('persistenceDays')}
                </div>
              </th>
              <th className="py-2.5 px-3 cursor-pointer" onClick={() => handleSort('frp')}>
                <div className="flex items-center space-x-1">
                  <span>PEAK FRP</span>
                  {renderSortIcon('frp')}
                </div>
              </th>
              <th className="py-2.5 px-3">NEAREST FACILITY</th>
              <th className="py-2.5 px-3 cursor-pointer" onClick={() => handleSort('distance')}>
                <div className="flex items-center space-x-1">
                  <span>DIST</span>
                  {renderSortIcon('distance')}
                </div>
              </th>
              <th className="py-2.5 px-3 cursor-pointer" onClick={() => handleSort('priorityScore')}>
                <div className="flex items-center space-x-1">
                  <span>PRIORITY</span>
                  {renderSortIcon('priorityScore')}
                </div>
              </th>
              <th className="py-2.5 px-3 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle font-mono text-xs">
            {paginatedIncidents.length === 0 ? (
              <tr>
                <td colSpan={11} className="py-8 text-center text-slate-400 font-mono">
                  NO THERMAL EVENTS MATCH CURRENT FILTERS
                </td>
              </tr>
            ) : (
              paginatedIncidents.map((incident) => {
                const isSelected = selectedId === incident.id;
                return (
                  <tr
                    key={incident.id}
                    onClick={() => {
                      if (onSelectIncident) onSelectIncident(incident);
                    }}
                    className={`hover:bg-background-hover/70 cursor-pointer transition-colors ${
                      isSelected ? 'bg-sky-950/40 border-l-2 border-sky-400' : ''
                    }`}
                  >
                    <td className="py-2.5 px-3 font-bold text-sky-400 whitespace-nowrap">
                      #{incident.id}
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap text-[11px]">
                      {formatUtcDateTime(incident.timestamp).substring(5, 16)}
                    </td>
                    <td className="py-2.5 px-3 text-slate-300 font-sans text-xs whitespace-nowrap">
                      <div>{incident.district}, {incident.state}</div>
                      <div className="text-[10px] font-mono text-slate-400">
                        {incident.latitude.toFixed(2)}°N, {incident.longitude.toFixed(2)}°E
                      </div>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <ClassificationBadge classification={incident.classification} />
                    </td>
                    <td className="py-2.5 px-3 text-slate-200 font-bold whitespace-nowrap">
                      {incident.aiConfidence.toFixed(1)}%
                    </td>
                    <td className="py-2.5 px-3 text-slate-200 whitespace-nowrap">
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[11px]">
                        {incident.persistenceDays}d
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-bold text-orange-400 whitespace-nowrap">
                      {formatFRP(incident.peakFrp)}
                    </td>
                    <td className="py-2.5 px-3 font-sans text-slate-300 max-w-[180px] truncate" title={incident.nearestFacility.name}>
                      {incident.nearestFacility.name}
                    </td>
                    <td className="py-2.5 px-3 text-sky-300 whitespace-nowrap">
                      {incident.nearestFacility.distanceKm.toFixed(2)} km
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <PriorityBadge level={incident.priorityLevel} />
                    </td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/incidents/${incident.id}`);
                        }}
                        className="px-2 py-1 bg-sky-950/80 hover:bg-sky-900 border border-sky-700/80 text-sky-300 rounded text-[11px] font-mono transition-colors inline-flex items-center space-x-1"
                      >
                        <span>VIEW</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-xs font-mono bg-background-deep text-slate-400">
        <div className="flex items-center space-x-2">
          <span>Rows per page:</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            aria-label="Rows per page"
            className="bg-background-surface border border-border-subtle rounded px-2 py-1 text-slate-200 outline-none"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        <div className="flex items-center space-x-3">
          <span>
            Page {currentPage} of {totalPages} ({sortedIncidents.length} total events)
          </span>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 bg-background-surface hover:bg-background-hover disabled:opacity-40 border border-border-subtle rounded text-slate-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 bg-background-surface hover:bg-background-hover disabled:opacity-40 border border-border-subtle rounded text-slate-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
