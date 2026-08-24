import React, { useState, useEffect } from 'react';
import {
  fetchRegionalAnalytics,
  fetchClassificationDistribution,
  fetchTimelineTrends
} from '../api/analytics';
import {
  RegionalAnalyticsData,
  ClassificationDistribution,
  TimelineTrendPoint
} from '../api/types';
import { formatFRP } from '../utils/formatters';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon,
  Layers,
  MapPin,
  Flame,
  Factory
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  Legend
} from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const [regionalData, setRegionalData] = useState<RegionalAnalyticsData[]>([]);
  const [classifications, setClassifications] = useState<ClassificationDistribution[]>([]);
  const [trends, setTrends] = useState<TimelineTrendPoint[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [reg, cls, trn] = await Promise.all([
          fetchRegionalAnalytics(),
          fetchClassificationDistribution(),
          fetchTimelineTrends()
        ]);
        setRegionalData(reg);
        setClassifications(cls);
        setTrends(trn);
      } catch (err) {
        console.error('Failed to load analytics telemetry:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-3">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-sky-400" />
            <h1 className="text-base font-mono font-bold uppercase tracking-wider text-slate-100">
              HISTORICAL & REGIONAL THERMAL ANALYTICS
            </h1>
          </div>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Macro analysis of temporal thermal emissions, industrial basin concentrations, and machine-learning classifications.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
          <span>Baseline Model: 90-Day Sliding VIIRS Window</span>
        </div>
      </div>

      {/* Row 1: 7-Day Multi-Parameter Trend + Classification Distribution Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Temporal Trends (7 cols) */}
        <div className="lg:col-span-7 bg-background-surface border border-border-subtle rounded p-4">
          <div className="flex items-center justify-between border-b border-border-subtle pb-2 mb-3">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-sky-400" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
                TEMPORAL EMISSION TRENDS (LAST 7 DAYS)
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400">Active Anomaly Flux</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends} margin={{ top: 10, right: 15, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F293D" vertical={false} />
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
                <Legend
                  wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '8px' }}
                />
                <Line
                  type="monotone"
                  dataKey="totalAnomalies"
                  name="Total FIRMS Detections"
                  stroke="#38BDF8"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="industrialCount"
                  name="Industrial Correlated"
                  stroke="#F97316"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="highPriorityCount"
                  name="High/Crit Priority"
                  stroke="#EF4444"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Classification Distribution (5 cols) */}
        <div className="lg:col-span-5 bg-background-surface border border-border-subtle rounded p-4 text-slate-200">
          <div className="flex items-center justify-between border-b border-border-subtle pb-2 mb-3">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-sky-400" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
                AI CLASSIFICATION BREAKDOWN
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400">1,284 Total</span>
          </div>

          <div className="space-y-3">
            {classifications.map((item, idx) => (
              <div key={idx} className="bg-background-deep p-2.5 rounded border border-border-subtle">
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center space-x-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></span>
                    <span className="font-medium text-slate-200">{item.name}</span>
                  </div>
                  <div className="font-mono text-xs text-slate-200 font-bold">
                    {item.count}{' '}
                    <span className="text-[10px] text-slate-400 font-normal">
                      ({item.percentage.toFixed(1)}%)
                    </span>
                  </div>
                </div>

                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-1">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color
                    }}
                  />
                </div>

                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>Avg Model Confidence</span>
                  <span className="text-sky-400 font-bold">{item.avgConfidence.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Regional Industrial Corridors Analysis Bar Chart */}
      <div className="bg-background-surface border border-border-subtle rounded p-4">
        <div className="flex items-center justify-between border-b border-border-subtle pb-2 mb-3">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-sky-400" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
              ACTIVE THERMAL ANOMALIES BY INDUSTRIAL BASIN / STATE
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Ranked by Anomaly Volume
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionalData} margin={{ top: 10, right: 15, left: -10, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F293D" vertical={false} />
              <XAxis
                dataKey="region"
                stroke="#64748B"
                interval={0}
                angle={-15}
                textAnchor="end"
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
              <Legend
                wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '10px' }}
              />
              <Bar dataKey="activeAnomalies" name="Active Anomalies" fill="#38BDF8" radius={[2, 2, 0, 0]} />
              <Bar dataKey="persistentCount" name="Persistent Sources" fill="#F97316" radius={[2, 2, 0, 0]} />
              <Bar dataKey="industrialCount" name="Industrial Correlated" fill="#10B981" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Industrial Regional Data Grid */}
      <div className="bg-background-surface border border-border-subtle rounded overflow-hidden">
        <div className="p-3 border-b border-border-subtle bg-background-deep flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Factory className="w-4 h-4 text-sky-400" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
              REGIONAL INTENSITY & SECTOR CONCENTRATION MATRIX
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-background-deep/60 border-b border-border-subtle text-[11px] text-slate-400 uppercase">
                <th className="py-2.5 px-3">REGION / BASIN</th>
                <th className="py-2.5 px-3">STATE</th>
                <th className="py-2.5 px-3">ACTIVE DETECTIONS</th>
                <th className="py-2.5 px-3">PERSISTENT</th>
                <th className="py-2.5 px-3">INDUSTRIAL</th>
                <th className="py-2.5 px-3">MEAN FRP</th>
                <th className="py-2.5 px-3">MAX PEAK FRP</th>
                <th className="py-2.5 px-3">DOMINANT SECTOR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-slate-200">
              {regionalData.map((reg, idx) => (
                <tr key={idx} className="hover:bg-background-hover/60">
                  <td className="py-2.5 px-3 font-bold text-sky-400">{reg.region}</td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans">{reg.state}</td>
                  <td className="py-2.5 px-3 font-bold text-slate-100">{reg.activeAnomalies}</td>
                  <td className="py-2.5 px-3 text-sky-300">{reg.persistentCount}</td>
                  <td className="py-2.5 px-3 text-orange-400">{reg.industrialCount}</td>
                  <td className="py-2.5 px-3 text-slate-300">{formatFRP(reg.meanFRP)}</td>
                  <td className="py-2.5 px-3 font-bold text-red-400">{formatFRP(reg.maxFRP)}</td>
                  <td className="py-2.5 px-3 text-slate-400 font-sans">{reg.dominantSector}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
