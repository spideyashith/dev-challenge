'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Entry } from '../lib/types';

interface PassionChartProps {
  entries: Entry[];
}

interface ChartDataPoint {
  date: string;
  label: string;
  score: number;
  category: string;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChartDataPoint }>;
}) {
  if (!active || !payload || payload.length === 0) return null;

  const data = payload[0].payload;
  const scoreColor =
    data.score >= 80
      ? '#39ff14'
      : data.score >= 60
      ? '#00d4ff'
      : data.score >= 40
      ? '#ffea00'
      : '#ff2d78';

  return (
    <div
      style={{
        background: 'rgba(10, 10, 15, 0.95)',
        border: `1px solid ${scoreColor}`,
        borderRadius: '8px',
        padding: '12px 16px',
        boxShadow: `0 0 20px ${scoreColor}33`,
      }}
    >
      <p style={{ color: '#8a8a9a', fontSize: '12px', margin: 0 }}>{data.label}</p>
      <p style={{ color: scoreColor, fontSize: '24px', fontWeight: 700, margin: '4px 0' }}>
        {data.score}
      </p>
      <p
        style={{
          color: scoreColor,
          fontSize: '11px',
          margin: 0,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        {data.category}
      </p>
    </div>
  );
}

export default function PassionChart({ entries }: PassionChartProps) {
  if (entries.length === 0) {
    return (
      <div className="chart-empty">
        <p>No entries yet. Start logging to see your passion chart!</p>
      </div>
    );
  }

  // Sort entries by date ascending for the chart
  const chartData: ChartDataPoint[] = [...entries]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((e) => ({
      date: e.date,
      label: new Date(e.date + 'T00:00:00').toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      score: e.score,
      category: e.category,
    }));

  const avgScore = Math.round(
    entries.reduce((sum, e) => sum + e.score, 0) / entries.length
  );

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Passion Over Time</h3>
        <div className="chart-avg">
          avg: <span className="chart-avg-value">{avgScore}</span>
        </div>
      </div>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#39ff14" stopOpacity={0.4} />
                <stop offset="50%" stopColor="#00d4ff" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#ff2d78" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ff2d78" />
                <stop offset="50%" stopColor="#00d4ff" />
                <stop offset="100%" stopColor="#39ff14" />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fill: '#5a5a6a', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#5a5a6a', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              ticks={[0, 25, 50, 75, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              y={avgScore}
              stroke="#8a8a9a"
              strokeDasharray="4 4"
              strokeOpacity={0.5}
            />
            <Area
              type="monotone"
              dataKey="score"
              stroke="url(#strokeGradient)"
              strokeWidth={2.5}
              fill="url(#scoreGradient)"
              dot={{
                fill: '#0a0a0f',
                stroke: '#00d4ff',
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{
                fill: '#39ff14',
                stroke: '#39ff14',
                strokeWidth: 2,
                r: 6,
                style: { filter: 'drop-shadow(0 0 6px #39ff14)' },
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
