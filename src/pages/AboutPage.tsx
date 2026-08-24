import React from 'react';
import {
  BookOpen,
  Database,
  Layers,
  Cpu,
  ShieldCheck,
  Code2,
  Terminal,
  Activity,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 font-sans text-slate-200">
      {/* Header */}
      <div className="border-b border-border-subtle pb-4">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-sky-400" />
          <h1 className="text-lg font-mono font-bold uppercase tracking-wider text-slate-100">
            SYSTEM METHODOLOGY, SENSORS & DATA TRANSPARENCY
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Technical documentation for Smart India Hackathon Problem Statement SIH26162: AI-Based Detection and Classification of Industrial Fires and Persistent Thermal Sources.
        </p>
      </div>

      {/* Section 1: Data Sources & Provenance */}
      <div className="bg-background-surface border border-border-subtle rounded p-5 space-y-4">
        <div className="flex items-center space-x-2 border-b border-border-subtle pb-2">
          <Database className="w-4 h-4 text-sky-400" />
          <h2 className="text-sm font-mono font-bold uppercase text-slate-100">
            1. DATA INGESTION & SENSOR PROVENANCE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-background-deep p-3.5 rounded border border-border-subtle space-y-2">
            <div className="font-mono font-bold text-sky-300 uppercase">
              NASA FIRMS LANCE (Near-Real-Time)
            </div>
            <p className="text-slate-300 font-sans leading-relaxed">
              Thermal anomaly observations are ingested from the NASA Fire Information for Resource Management System (FIRMS). Ingestion feeds incorporate both VIIRS (375m spatial resolution on Suomi-NPP, NOAA-20, and NOAA-21) and MODIS (1km resolution on Terra and Aqua).
            </p>
            <div className="text-[11px] font-mono text-slate-400">
              Key Bands: Band I4 (3.9 µm mid-IR) & Band I5 (11.0 µm thermal IR).
            </div>
          </div>

          <div className="bg-background-deep p-3.5 rounded border border-border-subtle space-y-2">
            <div className="font-mono font-bold text-emerald-300 uppercase">
              OpenStreetMap (OSM) Geospatial Context
            </div>
            <p className="text-slate-300 font-sans leading-relaxed">
              Industrial polygons and point assets are ingested from OpenStreetMap using tags including <code className="bg-slate-800 px-1 rounded text-sky-300 font-mono">landuse=industrial</code>, <code className="bg-slate-800 px-1 rounded text-sky-300 font-mono">man_made=works</code>, <code className="bg-slate-800 px-1 rounded text-sky-300 font-mono">industrial=*</code>, and <code className="bg-slate-800 px-1 rounded text-sky-300 font-mono">power=plant</code>.
            </p>
            <div className="text-[11px] font-mono text-slate-400">
              Spatial Index: PostGIS R-Tree QuadKey geometry buffers.
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Mathematical Formulations */}
      <div className="bg-background-surface border border-border-subtle rounded p-5 space-y-4 font-mono text-xs">
        <div className="flex items-center space-x-2 border-b border-border-subtle pb-2">
          <Activity className="w-4 h-4 text-orange-400" />
          <h2 className="text-sm font-mono font-bold uppercase text-slate-100">
            2. MATHEMATICAL & ALGORITHMIC FORMULATIONS
          </h2>
        </div>

        <div className="space-y-4">
          <div className="bg-background-deep p-3.5 rounded border border-border-subtle space-y-2">
            <div className="text-sky-300 font-bold">
              A. Fire Radiative Power (FRP) Radiance Formulation (Kaufman / Wooster Method)
            </div>
            <div className="p-3 bg-slate-950 rounded border border-slate-800 text-slate-200 overflow-x-auto text-[11px]">
              FRP = [ (A_pix * σ) / a ] * (L_4 - L_4,bg)
            </div>
            <p className="text-slate-400 font-sans text-xs">
              Where <span className="font-mono">A_pix</span> is the satellite ground pixel area (375m x 375m), <span className="font-mono">L_4</span> is the 4µm sensor spectral radiance, <span className="font-mono">L_4,bg</span> is the background non-fire radiance, and <span className="font-mono">a</span> is the empirical sensor radiative coefficient.
            </p>
          </div>

          <div className="bg-background-deep p-3.5 rounded border border-border-subtle space-y-2">
            <div className="text-orange-300 font-bold">
              B. AI-Derived Priority / Risk Scoring Metric (0 - 100 Scale)
            </div>
            <div className="p-3 bg-slate-950 rounded border border-slate-800 text-slate-200 overflow-x-auto text-[11px]">
              Priority_Score = 0.35 * S_intensity + 0.25 * S_persistence + 0.20 * S_proximity + 0.20 * S_recurrence
            </div>
            <p className="text-slate-400 font-sans text-xs">
              Where <span className="font-mono">S_intensity</span> is normalized FRP and brightness temp, <span className="font-mono">S_persistence</span> weights continuous multi-day observations, <span className="font-mono">S_proximity</span> computes inverted exponential distance to licensed industrial assets, and <span className="font-mono">S_recurrence</span> measures 90-day baseline deviation.
            </p>
          </div>
        </div>
      </div>

      {/* Section 3: AI & Machine Learning Classification Engine */}
      <div className="bg-background-surface border border-border-subtle rounded p-5 space-y-4">
        <div className="flex items-center space-x-2 border-b border-border-subtle pb-2">
          <Cpu className="w-4 h-4 text-purple-400" />
          <h2 className="text-sm font-mono font-bold uppercase text-slate-100">
            3. EXPLAINABLE AI CLASSIFICATION ARCHITECTURE
          </h2>
        </div>

        <p className="text-xs text-slate-300 font-sans leading-relaxed">
          ThermoWatch utilizes an ensemble machine learning classification pipeline combining Gradient-Boosted Decision Trees (XGBoost/LightGBM) with spatial graph convolutions. Features extracted per thermal anomaly include:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs font-mono">
          <div className="bg-background-deep p-3 rounded border border-border-subtle">
            <div className="text-sky-400 font-bold mb-1">Radiative Features</div>
            <div className="text-slate-400 text-[11px] font-sans">
              Peak FRP, Mean FRP, I4/I5 temperature delta, sub-pixel fire fraction.
            </div>
          </div>
          <div className="bg-background-deep p-3 rounded border border-border-subtle">
            <div className="text-emerald-400 font-bold mb-1">Spatial Features</div>
            <div className="text-slate-400 text-[11px] font-sans">
              Distance to nearest OSM polygon, landcover class, perimeter drift velocity.
            </div>
          </div>
          <div className="bg-background-deep p-3 rounded border border-border-subtle">
            <div className="text-purple-400 font-bold mb-1">Temporal Features</div>
            <div className="text-slate-400 text-[11px] font-sans">
              Consecutive active days, diurnal/nocturnal ratio, 90-day recurrence count.
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Data Transparency & Limitation Notice */}
      <div className="bg-background-surface border border-border-subtle rounded p-5 space-y-3">
        <div className="flex items-center space-x-2 border-b border-border-subtle pb-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <h2 className="text-sm font-mono font-bold uppercase text-slate-100">
            4. DATA TRANSPARENCY & OPERATIONAL LIMITATIONS
          </h2>
        </div>

        <div className="space-y-2 text-xs font-sans text-slate-300 leading-relaxed">
          <div className="flex items-start space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong>Observational Data vs AI Predictions:</strong> ThermoWatch explicitly demarcates raw FIRMS satellite observations from derived statistical aggregations and machine-learning predictions.
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong>Cloud Cover & Obscuration:</strong> Thick cloud cover, heavy smoke plumes, or intense monsoonal weather can obstruct optical/thermal sensors, temporarily suppressing satellite detections.
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong>Demonstration Mode:</strong> When external NASA or OSM APIs are offline, ThermoWatch operates in typed demonstration mode with zero fabricated telemetry.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
