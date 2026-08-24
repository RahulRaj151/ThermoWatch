import React from 'react';
import { Link } from 'react-router-dom';
import { ThermalIncident } from '../../api/types';
import { formatFRP, formatUtcDate } from '../../utils/formatters';
import { PriorityBadge } from '../common/StatusBadge';
import { ExternalLink, Factory, Activity, Clock, Flame } from 'lucide-react';

interface IncidentPopupProps {
  incident: ThermalIncident;
  onClose?: () => void;
}

export const IncidentPopup: React.FC<IncidentPopupProps> = ({ incident, onClose }) => {
  return (
    <div className="w-72 text-slate-200 font-sans select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-subtle pb-2 mb-2">
        <div className="flex items-center space-x-1.5">
          <Flame className="w-4 h-4 text-sky-400" />
          <span className="font-mono font-bold text-xs text-slate-100 tracking-wider">
            EVENT #{incident.id}
          </span>
        </div>
        <PriorityBadge level={incident.priorityLevel} size="sm" />
      </div>

      {/* Primary Metrics Grid */}
      <div className="space-y-1.5 text-[11px]">
        <div className="flex justify-between py-0.5 border-b border-slate-800/60">
          <span className="text-slate-400">Classification</span>
          <span className="font-semibold text-slate-200">{incident.classification}</span>
        </div>

        <div className="flex justify-between py-0.5 border-b border-slate-800/60">
          <span className="text-slate-400">AI Confidence</span>
          <span className="font-mono text-sky-400 font-bold">{incident.aiConfidence.toFixed(1)}%</span>
        </div>

        <div className="flex justify-between py-0.5 border-b border-slate-800/60">
          <span className="text-slate-400 flex items-center">
            <Activity className="w-3 h-3 mr-1 text-slate-400" />
            Peak / Mean FRP
          </span>
          <span className="font-mono text-slate-100">
            {formatFRP(incident.peakFrp)} / {formatFRP(incident.meanFrp)}
          </span>
        </div>

        <div className="flex justify-between py-0.5 border-b border-slate-800/60">
          <span className="text-slate-400 flex items-center">
            <Clock className="w-3 h-3 mr-1 text-slate-400" />
            Persistence
          </span>
          <span className="font-mono text-slate-200 font-bold">
            {incident.persistenceDays} {incident.persistenceDays === 1 ? 'day' : 'days'}
          </span>
        </div>

        <div className="py-1 bg-slate-900/60 px-2 rounded border border-slate-800/80 my-1">
          <div className="text-slate-400 text-[10px] flex items-center mb-0.5">
            <Factory className="w-3 h-3 mr-1 text-slate-400" />
            Nearest Facility
          </div>
          <div className="font-medium text-slate-200 text-[11px] truncate" title={incident.nearestFacility.name}>
            {incident.nearestFacility.name}
          </div>
          <div className="text-[10px] font-mono text-sky-400 mt-0.5">
            Distance: {incident.nearestFacility.distanceKm.toFixed(2)} km
          </div>
        </div>

        <div className="flex justify-between text-[10px] font-mono text-slate-400 pt-0.5">
          <span>First: {formatUtcDate(incident.firstDetected)}</span>
          <span>Latest: {formatUtcDate(incident.lastDetected)}</span>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-3 pt-2 border-t border-border-subtle flex items-center space-x-2">
        <Link
          to={`/incidents/${incident.id}`}
          onClick={onClose}
          className="w-full flex items-center justify-center space-x-1.5 py-1.5 px-3 bg-sky-900/70 hover:bg-sky-800 border border-sky-600/80 text-sky-200 rounded text-xs font-mono font-medium transition-colors"
        >
          <span>INVESTIGATE INCIDENT</span>
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};
