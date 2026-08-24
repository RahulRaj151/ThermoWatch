import React from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  ArrowRight,
  Database,
  MapPin,
  Clock,
  Brain,
  ShieldAlert,
  Search,
  Activity,
  Layers,
  CheckCircle2,
  Terminal
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const pipelineSteps = [
    { label: 'NASA FIRMS', desc: 'MODIS & VIIRS 375m NRT thermal anomalies' },
    { label: 'THERMAL DETECTION', desc: 'Sub-pixel Radiative Power (FRP) & I4/I5 extraction' },
    { label: 'GEOSPATIAL CORRELATION', desc: 'OSM industrial facility spatial join & buffers' },
    { label: 'AI CLASSIFICATION', desc: 'Multi-temporal feature attribution & categorization' },
    { label: 'PERSISTENCE ANALYSIS', desc: 'Multi-day diurnal recurrence & baseline matching' },
    { label: 'RISK PRIORITIZATION', desc: '0-100 algorithmic triage scoring & dispatch' },
  ];

  const capabilities = [
    {
      icon: Flame,
      title: 'Thermal Detection Engine',
      desc: 'Near-real-time ingestion of NASA FIRMS active fire pixels with sub-kilometer resolution from VIIRS and MODIS sensors.'
    },
    {
      icon: MapPin,
      title: 'Industrial Geospatial Context',
      desc: 'Automatic spatial cross-referencing with OpenStreetMap industrial complexes, refineries, blast furnaces, and power plants.'
    },
    {
      icon: Clock,
      title: 'Temporal Persistence Analysis',
      desc: 'Historical multi-day tracking to separate persistent steady-state industrial emitters from acute uncontrolled fires.'
    },
    {
      icon: Brain,
      title: 'Explainable AI Classification',
      desc: 'Interpretable machine learning classifications with explicit factor attributions and physical parameter rule validations.'
    },
    {
      icon: ShieldAlert,
      title: 'Algorithmic Risk Prioritization',
      desc: 'Computational 0-100 priority scoring combining radiative energy, spatial proximity, and operational recurrence.'
    },
    {
      icon: Search,
      title: 'Forensic Incident Investigation',
      desc: 'Complete analyst workbench featuring multi-spectral satellite overlays, FRP telemetry curves, and audit registers.'
    }
  ];

  return (
    <div className="min-h-screen bg-background-deep text-slate-100 font-sans selection:bg-sky-900 selection:text-sky-200">
      {/* Top Bar */}
      <div className="border-b border-border-subtle bg-background px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-7 h-7 rounded bg-sky-950 border border-sky-600/60 flex items-center justify-center text-sky-400">
            <Flame className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <span className="font-bold text-sm tracking-wider font-mono uppercase">
              THERMOWATCH
            </span>
            <span className="text-[10px] text-slate-400 font-mono ml-2">
              SIH26162
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-3 font-mono text-xs">
          <Link
            to="/about"
            className="text-slate-400 hover:text-slate-200 px-3 py-1.5 rounded hover:bg-background-surface transition-colors"
          >
            Methodology
          </Link>
          <Link
            to="/dashboard"
            className="px-3.5 py-1.5 bg-sky-900/80 hover:bg-sky-800 border border-sky-600/80 text-sky-200 rounded font-medium transition-colors flex items-center space-x-1.5"
          >
            <span>Launch Platform</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16 space-y-16">
        {/* Technical Hero */}
        <div className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded bg-slate-900 border border-border-subtle text-[11px] font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>SMART INDIA HACKATHON 2026 • PROBLEM STATEMENT SIH26162</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-mono tracking-tight text-slate-100">
            AI-Powered Industrial Thermal Intelligence
          </h1>

          <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed border-l-2 border-sky-500 pl-4">
            Detect, classify, and investigate industrial fires and persistent thermal anomalies using satellite observations, geospatial context, and machine-learning-driven analysis.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
            <Link
              to="/dashboard"
              className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold rounded flex items-center space-x-2 transition-colors shadow-subtle"
            >
              <span>OPEN INTELLIGENCE DASHBOARD</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/about"
              className="px-4 py-2.5 bg-background-surface hover:bg-background-hover border border-border-subtle text-slate-200 rounded transition-colors flex items-center space-x-1.5"
            >
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span>EXPLORE METHODOLOGY</span>
            </Link>
          </div>
        </div>

        {/* Technical Dataflow Architecture Pipeline */}
        <div className="bg-background-surface border border-border-subtle rounded p-6">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center space-x-2">
            <Layers className="w-4 h-4 text-sky-400" />
            <span>OPERATIONAL PROCESSING PIPELINE (OBSERVE → CLASSIFY → PRIORITIZE)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-3 relative">
            {pipelineSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-background-deep p-3.5 rounded border border-border-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="text-[10px] font-mono text-sky-400 font-bold mb-1">
                    STEP 0{idx + 1}
                  </div>
                  <div className="text-xs font-bold font-mono text-slate-200 uppercase mb-1.5">
                    {step.label}
                  </div>
                  <div className="text-[11px] text-slate-400 leading-snug">
                    {step.desc}
                  </div>
                </div>
                {idx < pipelineSteps.length - 1 && (
                  <div className="hidden md:block text-right mt-2 text-slate-600 font-mono">
                    &rarr;
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Core Technical Capabilities */}
        <div>
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-6">
            CORE SYSTEM CAPABILITIES
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={idx}
                  className="bg-background-surface border border-border-subtle hover:border-slate-700 rounded p-4 flex flex-col justify-between transition-colors"
                >
                  <div className="mb-3">
                    <div className="w-8 h-8 rounded bg-background-deep border border-border-subtle flex items-center justify-center text-sky-400 mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-200 font-mono mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      {cap.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operational Telemetry Summary Banner */}
        <div className="bg-background-deep border border-border-subtle rounded p-5 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-slate-400">
          <div className="flex items-center space-x-6">
            <div>
              <span className="text-slate-400">MONITORED SENSORS: </span>
              <span className="text-slate-200 font-bold">VIIRS (375m) & MODIS (1km)</span>
            </div>
            <div>
              <span className="text-slate-400">SPATIAL INDEX: </span>
              <span className="text-slate-200 font-bold">PostGIS R-Tree QuadKey</span>
            </div>
            <div>
              <span className="text-slate-400">DATA UPDATE: </span>
              <span className="text-emerald-400 font-bold">LANCE Near-Real-Time</span>
            </div>
          </div>
          <Link
            to="/dashboard"
            className="text-sky-400 hover:text-sky-300 font-bold inline-flex items-center space-x-1"
          >
            <span>Proceed to Live Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
