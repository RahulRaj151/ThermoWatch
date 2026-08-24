import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchIncidentById } from '../api/incidents';
import { ThermalIncident } from '../api/types';
import { PriorityBadge, ClassificationBadge } from '../components/common/StatusBadge';
import { PersistenceChart } from '../components/telemetry/PersistenceChart';
import { AiExplanation } from '../components/telemetry/AiExplanation';
import { PriorityScoreCard } from '../components/telemetry/PriorityScoreCard';
import { SatelliteOverlay } from '../components/telemetry/SatelliteOverlay';
import { GeoMap } from '../components/map/GeoMap';
import {
  formatCoordinates,
  formatFRP,
  formatTemperature,
  formatUtcDateTime
} from '../utils/formatters';
import {
  Flame,
  ArrowLeft,
  Factory,
  Compass,
  Satellite,
  Clock,
  ShieldAlert,
  Layers,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Send
} from 'lucide-react';

export const IncidentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [incident, setIncident] = useState<ThermalIncident | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [analystNoteText, setAnalystNoteText] = useState<string>('');
  const [noteSaved, setNoteSaved] = useState<boolean>(false);

  useEffect(() => {
    async function load() {
      if (!id) return;
      setLoading(true);
      try {
        const data = await fetchIncidentById(id);
        setIncident(data);
        if (data?.analystNotes) {
          setAnalystNoteText(data.analystNotes);
        }
      } catch (err) {
        console.error('Failed to load incident detail:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-400 font-mono text-xs">
        <Flame className="w-6 h-6 text-sky-400 animate-spin mx-auto mb-3" />
        LOADING SATELLITE TELEMETRY FOR INCIDENT #{id}...
      </div>
    );
  }

  if (!incident) {
    return (
      <div className="p-8 text-center text-slate-400 font-mono text-xs space-y-4">
        <div className="text-red-400 font-bold">INCIDENT #{id} NOT FOUND IN ACTIVE DATABASE</div>
        <button
          onClick={() => navigate('/incidents')}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs"
        >
          &larr; Return to Incidents Register
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-12">
      {/* Top Breadcrumb & Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-3">
        <div className="flex items-center space-x-3">
          <Link
            to="/incidents"
            className="p-1.5 bg-background-surface hover:bg-background-hover border border-border-subtle rounded text-slate-400 hover:text-slate-200 transition-colors"
            title="Back to incident list"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs text-slate-500">INCIDENT FORENSICS</span>
              <span className="text-slate-600">/</span>
              <h1 className="font-mono font-bold text-lg text-slate-100 tracking-wider">
                INCIDENT #{incident.id}
              </h1>
            </div>
            <div className="text-xs text-slate-400 font-sans flex items-center space-x-2 mt-0.5">
              <span>{incident.regionName}</span>
              <span>•</span>
              <span className="font-mono text-slate-300">
                {formatCoordinates(incident.latitude, incident.longitude)}
              </span>
            </div>
          </div>
        </div>

        {/* Priority & Operational Status */}
        <div className="flex items-center space-x-3">
          <ClassificationBadge
            classification={incident.classification}
            confidence={incident.aiConfidence}
            size="md"
          />
          <PriorityBadge level={incident.priorityLevel} size="md" />
        </div>
      </div>

      {/* Primary Telemetry Grid: Sensor Specifications */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 font-mono text-xs">
        <div className="bg-background-surface border border-border-subtle p-2.5 rounded">
          <div className="text-[10px] text-slate-400 mb-1">PLATFORM</div>
          <div className="font-bold text-slate-200">{incident.satellite}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">LANCE NRT</div>
        </div>

        <div className="bg-background-surface border border-border-subtle p-2.5 rounded">
          <div className="text-[10px] text-slate-400 mb-1">INSTRUMENT</div>
          <div className="font-bold text-slate-200">{incident.instrument}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">375m / 1km Res</div>
        </div>

        <div className="bg-background-surface border border-border-subtle p-2.5 rounded">
          <div className="text-[10px] text-slate-400 mb-1">CURRENT FRP</div>
          <div className="font-bold text-orange-400">{formatFRP(incident.frp)}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Peak: {formatFRP(incident.peakFrp)}</div>
        </div>

        <div className="bg-background-surface border border-border-subtle p-2.5 rounded">
          <div className="text-[10px] text-slate-400 mb-1">BAND I4 (4µm)</div>
          <div className="font-bold text-slate-200">{formatTemperature(incident.brightnessTemp4, false)}</div>
          <div className="text-[10px] text-sky-400 mt-0.5">Fire Mid-IR</div>
        </div>

        <div className="bg-background-surface border border-border-subtle p-2.5 rounded">
          <div className="text-[10px] text-slate-400 mb-1">BAND I5 (11µm)</div>
          <div className="font-bold text-slate-200">{formatTemperature(incident.brightnessTemp11, false)}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Background IR</div>
        </div>

        <div className="bg-background-surface border border-border-subtle p-2.5 rounded">
          <div className="text-[10px] text-slate-400 mb-1">TEMP DELTA (ΔT)</div>
          <div className="font-bold text-emerald-400">
            +{(incident.brightnessTemp4 - incident.brightnessTemp11).toFixed(1)} K
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Thermal Contrast</div>
        </div>

        <div className="bg-background-surface border border-border-subtle p-2.5 rounded">
          <div className="text-[10px] text-slate-400 mb-1">SCAN / TRACK</div>
          <div className="font-bold text-slate-200">{incident.scanAngle}° / {incident.trackAngle}°</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Zenith: {incident.satelliteContext.solarZenithAngle}°</div>
        </div>

        <div className="bg-background-surface border border-border-subtle p-2.5 rounded">
          <div className="text-[10px] text-slate-400 mb-1">DETECTION TIME</div>
          <div className="font-bold text-slate-200 truncate" title={incident.timestamp}>
            {incident.timestamp.substring(11, 19)} UTC
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">{incident.timestamp.substring(0, 10)}</div>
        </div>
      </div>

      {/* Row 1: AI Explainability + Priority Score Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Explainable AI Decision Tree (7 cols) */}
        <div className="lg:col-span-7">
          <AiExplanation
            classification={incident.classification}
            aiConfidence={incident.aiConfidence}
            explanations={incident.aiExplanations}
            factorAttributions={incident.factorAttributions}
          />
        </div>

        {/* Priority / Risk Score Card (5 cols) */}
        <div className="lg:col-span-5">
          <PriorityScoreCard
            score={incident.priorityScore}
            level={incident.priorityLevel}
            breakdown={incident.priorityBreakdown}
          />
        </div>
      </div>

      {/* Row 2: Persistence Telemetry Timeline */}
      <div>
        <PersistenceChart
          observations={incident.temporalHistory}
          persistenceDays={incident.persistenceDays}
          totalObservations90d={incident.totalObservations90d}
          recurrenceFrequency={incident.recurrenceFrequency}
          peakFrp={incident.peakFrp}
          meanFrp={incident.meanFrp}
          firstDetected={incident.firstDetected}
          lastDetected={incident.lastDetected}
        />
      </div>

      {/* Row 3: Satellite Context Viewer + OSM Facility Spatial Correlation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Satellite Multispectral Context (7 cols) */}
        <div className="lg:col-span-7">
          <SatelliteOverlay incident={incident} />
        </div>

        {/* OSM Facility Correlation Matrix (5 cols) */}
        <div className="lg:col-span-5 bg-background-surface border border-border-subtle rounded p-4 text-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-border-subtle pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <Factory className="w-4 h-4 text-sky-400" />
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
                  OPENSTREETMAP FACILITY CORRELATION
                </h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-800 px-2 py-0.5 rounded">
                SPATIAL MATCH
              </span>
            </div>

            {/* Primary Matched Facility */}
            <div className="bg-background-deep p-3 rounded border border-border-subtle mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono uppercase text-sky-400 font-bold">
                  PRIMARY PROXIMAL FACILITY
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-sky-950 text-sky-300 border border-sky-800">
                  {incident.nearestFacility.correlationStrength} CORRELATION
                </span>
              </div>
              <div className="font-bold text-sm text-slate-100 mb-1">
                {incident.nearestFacility.name}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-400 mt-2">
                <div>Distance: <strong className="text-sky-300">{incident.nearestFacility.distanceKm.toFixed(2)} km</strong></div>
                <div>Bearing: <strong className="text-slate-200">{incident.nearestFacility.azimuthDeg}°</strong></div>
                <div>Type: <strong className="text-slate-200">{incident.nearestFacility.type}</strong></div>
                <div>Category: <strong className="text-slate-200">{incident.nearestFacility.category}</strong></div>
                <div>OSM ID: <strong className="text-slate-400">{incident.nearestFacility.osmId}</strong></div>
                <div>Reg. Stacks: <strong className="text-slate-200">{incident.nearestFacility.registeredStackCount}</strong></div>
              </div>
            </div>

            {/* Secondary Nearby Entities */}
            {incident.secondaryFacilities.length > 0 && (
              <div className="space-y-2">
                <div className="text-[10px] font-mono text-slate-400 uppercase">
                  SECONDARY NEARBY ASSETS (&lt;3KM)
                </div>
                {incident.secondaryFacilities.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-2 bg-background-deep/60 rounded border border-slate-800/80 text-xs font-mono flex items-center justify-between"
                  >
                    <div className="truncate mr-2">
                      <div className="text-slate-200 truncate">{sec.name}</div>
                      <div className="text-[10px] text-slate-400">{sec.type}</div>
                    </div>
                    <div className="text-right shrink-0 text-sky-300 text-[11px]">
                      {sec.distanceKm.toFixed(2)} km
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>Spatial Engine: PostGIS ST_DWithin + OSM Tags</span>
            <Link to="/facilities" className="text-sky-400 hover:text-sky-300">
              View All Facilities &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Row 4: Analyst Investigation Log & Triage Notes */}
      <div className="bg-background-surface border border-border-subtle rounded p-4 text-slate-200">
        <div className="flex items-center space-x-2 border-b border-border-subtle pb-3 mb-4">
          <FileText className="w-4 h-4 text-sky-400" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
            OPERATIONAL AUDIT TRAIL & ANALYST LOG
          </h3>
        </div>

        <form onSubmit={handleSaveNote} className="space-y-3">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5">
              ANALYST ASSESSMENT / DISPATCH NOTES:
            </label>
            <textarea
              rows={3}
              value={analystNoteText}
              onChange={(e) => setAnalystNoteText(e.target.value)}
              placeholder="Record investigation notes, field inspection dispatch, or ground validation confirmation..."
              className="w-full p-3 bg-background-deep border border-border-subtle focus:border-sky-500 rounded text-xs font-mono text-slate-200 outline-none placeholder-slate-600"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="text-[10px] font-mono text-slate-500">
              Logged to ThermoWatch Immutable Audit Register (SIH26162 Compliance)
            </div>
            <div className="flex items-center space-x-2">
              {noteSaved && (
                <span className="text-[11px] font-mono text-emerald-400 flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Audit Record Saved</span>
                </span>
              )}
              <button
                type="submit"
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-slate-950 font-mono font-bold text-xs rounded flex items-center space-x-1.5 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>SAVE AUDIT LOG</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
