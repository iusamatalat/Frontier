// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Chart Components
// Sparklines, Trend Charts, and Comparison Charts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useState, useEffect } from 'react';

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fillColor?: string;
}

export function Sparkline({ data, width = 80, height = 28, color = '#00F0FF', fillColor }: SparklineProps) {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDrawn(true), 200); return () => clearTimeout(t); }, []);

  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padding = 2;

  const points = data.map((v, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((v - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  const pathD = `M${points.join(' L')}`;
  const areaD = `${pathD} L${width - padding},${height} L${padding},${height} Z`;
  const fill = fillColor || color.replace(')', ', 0.1)').replace('rgb', 'rgba');

  return (
    <svg width={width} height={height} style={{ display: 'block', overflow: 'visible', filter: `drop-shadow(0 0 4px ${color})` }}>
      <path d={areaD} fill={fill} opacity={drawn ? 0.5 : 0} style={{ transition: 'd 500ms ease, opacity 500ms' }} />
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={drawn ? 'none' : '1000'}
        strokeDashoffset={drawn ? '0' : '1000'}
        style={{ transition: 'd 500ms ease, stroke-dashoffset 700ms ease-out' }}
      />
      {drawn && (
        <circle
          cx={parseFloat(points[points.length - 1].split(',')[0])}
          cy={parseFloat(points[points.length - 1].split(',')[1])}
          r="2.5"
          fill={color}
          style={{ transition: 'cx 500ms ease, cy 500ms ease', animation: 'fadeIn 300ms both' }}
        />
      )}
    </svg>
  );
}

interface TrendChartProps {
  data: { labels: string[]; values?: number[]; systolic?: number[]; diastolic?: number[]; rangeHigh: number; rangeLow: number };
  activeTab: string;
  height?: number;
}

export function TrendChart({ data, activeTab, height = 240 }: TrendChartProps) {
  const [drawn, setDrawn] = useState(false);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; value: string; label: string } | null>(null);

  useEffect(() => {
    setDrawn(false);
    const t = setTimeout(() => setDrawn(true), 100);
    return () => clearTimeout(t);
  }, [activeTab]);

  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = 1200;
  const chartHeight = height;
  const innerW = chartWidth - padding.left - padding.right;
  const innerH = chartHeight - padding.top - padding.bottom;

  const values = data.values || data.systolic || [];
  const allValues = data.diastolic ? [...values, ...data.diastolic] : values;
  const dataMin = Math.min(...allValues, data.rangeLow);
  const dataMax = Math.max(...allValues, data.rangeHigh);
  const range = dataMax - dataMin || 1;

  const getX = (i: number) => padding.left + (i / (data.labels.length - 1)) * innerW;
  const getY = (v: number) => padding.top + (1 - (v - dataMin) / range) * innerH;

  const buildPath = (vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${getX(i)},${getY(v)}`).join(' ');

  const mainPath = buildPath(values);
  const secondaryPath = data.diastolic ? buildPath(data.diastolic) : null;

  const rangeHighY = getY(data.rangeHigh);
  const rangeLowY = getY(data.rangeLow);

  const units: Record<string, string> = {
    heartRate: 'BPM', bloodPressure: 'mmHg', oxygen: '%', sleep: 'hrs'
  };

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        style={{ width: '100%', height: 'auto', minHeight: 200, filter: 'drop-shadow(0 0 8px rgba(0,240,255,0.4))' }}
      >
        {/* Target Range */}
        <rect
          x={padding.left} y={rangeHighY}
          width={innerW} height={rangeLowY - rangeHighY}
          fill="rgba(13,113,123,0.05)"
          rx="4"
        />
        <line x1={padding.left} y1={rangeHighY} x2={chartWidth - padding.right} y2={rangeHighY}
          stroke="rgba(13,113,123,0.15)" strokeDasharray="4 4" />
        <line x1={padding.left} y1={rangeLowY} x2={chartWidth - padding.right} y2={rangeLowY}
          stroke="rgba(13,113,123,0.15)" strokeDasharray="4 4" />

        {/* Grid lines */}
        {data.labels.map((_, i) => (
          <line key={i} x1={getX(i)} y1={padding.top} x2={getX(i)} y2={chartHeight - padding.bottom}
            stroke="rgba(1,26,36,0.04)" />
        ))}

        {/* Range labels */}
        <text x={padding.left - 8} y={rangeHighY + 4} textAnchor="end" fontSize="10" fill="#8FA3AD" fontFamily="'JetBrains Mono', monospace">
          {data.rangeHigh}
        </text>
        <text x={padding.left - 8} y={rangeLowY + 4} textAnchor="end" fontSize="10" fill="#8FA3AD" fontFamily="'JetBrains Mono', monospace">
          {data.rangeLow}
        </text>

        {/* Secondary line (diastolic) */}
        {secondaryPath && (
          <path
            d={secondaryPath}
            fill="none"
            stroke="#9D00FF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity={drawn ? 1 : 0}
            style={{ transition: 'opacity 500ms 200ms' }}
          />
        )}

        {/* Main line */}
        <path
          d={mainPath}
          fill="none"
          stroke="#00F0FF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={drawn ? 1 : 0}
          style={{ transition: 'opacity 500ms' }}
        />

        {/* Data points */}
        {values.map((v, i) => (
          <circle
            key={i}
            cx={getX(i)} cy={getY(v)} r="5"
            fill="#00F0FF"
            stroke="transparent"
            strokeWidth="2"
            opacity={drawn ? 1 : 0}
            style={{ transition: `opacity 300ms ${100 + i * 80}ms`, cursor: 'pointer' }}
            onMouseEnter={(e) => {
              const rect = (e.target as SVGElement).getBoundingClientRect();
              setTooltip({ x: rect.x, y: rect.y - 40, value: String(v), label: data.labels[i] });
            }}
            onMouseLeave={() => setTooltip(null)}
          />
        ))}

        {/* X-axis labels */}
        {data.labels.map((label, i) => (
          <text key={i} x={getX(i)} y={chartHeight - 12} textAnchor="middle" fontSize="11" fill="#8FA3AD" fontFamily="'Inter', sans-serif">
            {label}
          </text>
        ))}
      </svg>

      {/* Tooltip */}
      {tooltip && (
        <div style={{
          position: 'fixed', left: tooltip.x - 30, top: tooltip.y,
          background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '6px 12px', borderRadius: 8,
          fontSize: 12, fontFamily: "'JetBrains Mono', monospace", zIndex: 100,
          boxShadow: '0 4px 16px rgba(0,0,0,0.5)', pointerEvents: 'none',
          animation: 'fadeIn 150ms both'
        }}>
          {tooltip.label}: <strong>{tooltip.value}</strong> {units[activeTab] || ''}
        </div>
      )}
    </div>
  );
}

interface ComparisonChartProps {
  data: { label: string; submitted: number; latest: number; rangeMin: number; rangeMax: number; unit: string }[];
}

export function ComparisonChart({ data }: ComparisonChartProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {data.map((item, i) => {
        const range = item.rangeMax - item.rangeMin;
        const submittedPos = ((item.submitted - item.rangeMin) / range) * 100;
        const latestPos = ((item.latest - item.rangeMin) / range) * 100;

        return (
          <div key={i} style={{ animation: `fadeInUp 300ms both ${i * 80}ms` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
              <span style={{ fontWeight: 500, color: '#FFFFFF' }}>{item.label}</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
                {item.rangeMin}–{item.rangeMax} {item.unit}
              </span>
            </div>
            <div style={{ position: 'relative', height: 28, background: 'rgba(255,255,255,0.08)', borderRadius: 8 }}>
              {/* Normal range */}
              <div style={{
                position: 'absolute', left: '10%', right: '10%', top: 4, bottom: 4,
                background: 'rgba(255,255,255,0.05)', borderRadius: 4
              }} />
              {/* Submitted */}
              <div style={{
                position: 'absolute', left: `${Math.max(0, Math.min(100, submittedPos))}%`, top: '50%',
                transform: 'translate(-50%, -50%)', width: 12, height: 12, borderRadius: '50%',
                background: '#B4C5CC', border: '2px solid rgba(0,0,0,0.5)'
              }} />
              {/* Latest */}
              <div style={{
                position: 'absolute', left: `${Math.max(0, Math.min(100, latestPos))}%`, top: '50%',
                transform: 'translate(-50%, -50%)', width: 14, height: 14, borderRadius: '50%',
                background: '#00F0FF', border: '2px solid rgba(0,0,0,0.5)', boxShadow: '0 2px 8px rgba(0,240,255,0.3)'
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>
              <span>Submitted: <span style={{ fontFamily: "'JetBrains Mono', monospace", color: 'rgba(255,255,255,0.8)' }}>{item.submitted} {item.unit}</span></span>
              <span>Latest: <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#00F0FF', fontWeight: 500 }}>{item.latest} {item.unit}</span></span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
