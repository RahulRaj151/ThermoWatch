import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Line,
  ComposedChart
} from 'recharts';
import { TemporalObservation } from '../../api/types';
import { formatFRP, formatUtcDate } from '../../utils/formatters';
import { Clock, Activity, Calendar, Zap } from 'lucide-react';

interface PersistenceChartProps {
  observations: TemporalObservation[];
  persistenceDays: number;
  totalObservations90d: number;
  recurrenceFrequency: string;
  peakFrp: number;
  meanFrp: number;
  firstDetected: string;
  lastDetected: string;
}

export const PersistenceChart: React.FC<PersistenceChartProps> = ({
  observations,
  persistenceDays,
  totalObservations90d,
  recurrenceFrequency,
  peakFrp,
  meanFrp,
  firstDetected,
  lastDetected
}) => {
  const chartData = observations.map((obs) => ({
    displayDate: `${obs.date.split('-').slice(1).join('/')} ${obs.time}`,
    frp: obs.frp,
    brightness: obs.brightnessTemp4,
    satellite: obs.satellite,
    confidence: obs.confidence
  }));

  return (
    <div className="bg-background-surface border border-border-subtle rounded p-4 text-slate-200">
      {/* Title & Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between border-b border-border-subtle pb-3 mb-4 gap-2">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-sky-400" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-100">
            TEMPORAL PERSISTENCE & RADIATIVE INTENSITY
          </h3>
        </div>
        <div className="flex items-center space-x-3 text-[11px] font-mono">
          <span className="text-slate-400">RECURRENCE FREQUENCY:</span>
          <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 text-sky-300 rounded font-semibold">
            {recurrenceFrequency}
          </span>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 font-mono">
        <div className="bg-background-deep p-2.5 rounded border border-border-subtle">
          <div className="text-[10px] text-slate-400 flex items-center mb-1">
            <Clock className="w-3 h-3 mr-1 text-sky-400" />
            PERSISTENCE
          </div>
          <div className="text-base font-bold text-slate-100">
            {persistenceDays} <span className="text-xs font-normal text-slate-400">days active</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {totalObservations90d} obs / 90d window
          </div>
        </div>

        <div className="bg-background-deep p-2.5 rounded border border-border-subtle">
          <div className="text-[10px] text-slate-400 flex items-center mb-1">
            <Zap className="w-3 h-3 mr-1 text-orange-400" />
            PEAK FRP OUTPUT
          </div>
          <div className="text-base font-bold text-orange-400 font-mono">
            {formatFRP(peakFrp)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            Mean: {formatFRP(meanFrp)}
          </div>
        </div>

        <div className="bg-background-deep p-2.5 rounded border border-border-subtle">
          <div className="text-[10px] text-slate-400 flex items-center mb-1">
            <Calendar className="w-3 h-3 mr-1 text-slate-400" />
            FIRST DETECTION
          </div>
          <div className="text-xs font-bold text-slate-200">
            {formatUtcDate(firstDetected)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            Baseline acquisition
          </div>
        </div>

        <div className="bg-background-deep p-2.5 rounded border border-border-subtle">
          <div className="text-[10px] text-slate-400 flex items-center mb-1">
            <Calendar className="w-3 h-3 mr-1 text-emerald-400" />
            LATEST SATELLITE PASS
          </div>
          <div className="text-xs font-bold text-emerald-400">
            {formatUtcDate(lastDetected)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            LANCE Near-Real-Time
          </div>
        </div>
      </div>

      {/* Scientific Telemetry Chart */}
      <div className="h-56 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 15, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1F293D" vertical={false} />
            <XAxis
              dataKey="displayDate"
              stroke="#64748B"
              tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'monospace' }}
              tickLine={{ stroke: '#334155' }}
            />
            <YAxis
              yAxisId="left"
              stroke="#64748B"
              tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'monospace' }}
              tickLine={{ stroke: '#334155' }}
              label={{
                value: 'FRP (MW)',
                angle: -90,
                position: 'insideLeft',
                fill: '#F97316',
                fontSize: 10,
                fontFamily: 'monospace'
              }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[280, 420]}
              stroke="#64748B"
              tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'monospace' }}
              tickLine={{ stroke: '#334155' }}
              label={{
                value: 'Temp (K)',
                angle: 90,
                position: 'insideRight',
                fill: '#38BDF8',
                fontSize: 10,
                fontFamily: 'monospace'
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#121824',
                borderColor: '#222D42',
                borderRadius: '4px',
                fontSize: '11px',
                fontFamily: 'monospace',
                color: '#F1F5F9'
              }}
              formatter={(value: any, name: string) => {
                if (name === 'FRP (MW)') return [`${value} MW`, 'Radiative Power'];
                if (name === 'Brightness Temp (K)') return [`${value} K`, 'I4 Band Temp'];
                return [value, name];
              }}
            />
            <Bar
              yAxisId="left"
              dataKey="frp"
              name="FRP (MW)"
              fill="#F97316"
              radius={[2, 2, 0, 0]}
              barSize={18}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="brightness"
              name="Brightness Temp (K)"
              stroke="#38BDF8"
              strokeWidth={2}
              dot={{ r: 3, fill: '#38BDF8' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-2 border-t border-border-subtle pt-2">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 bg-orange-500 rounded-sm"></span>
            <span>FRP Radiative Power (MW)</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="w-2.5 h-0.5 bg-sky-400"></span>
            <span>Band I4 Brightness Temp (K)</span>
          </span>
        </div>
        <span>Sensor: NASA VIIRS (375m) & MODIS (1km)</span>
      </div>
    </div>
  );
};
