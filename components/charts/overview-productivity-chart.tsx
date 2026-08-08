'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useHover } from '@/lib/comparison/hover-context';
import { useMemo, useCallback, memo } from 'react';

interface OverviewData {
  label: string;
  tag: string;
  evidenceId: string;
  pct: number;
  n: number;
}

interface OverviewProductivityChartProps {
  deviceData: { device: string; tag: string; evidenceId: string; academicPct: number; n: number }[];
  ageData: { ageGroup: string; tag: string; evidenceId: string; pct: number; n: number }[];
  timeData: { period: string; tag: string; evidenceId: string; pct: number; n: number }[];
}

// Consistent colors matching other charts
const DEVICE_COLOR = '#ef4444'; // red-500
const AGE_COLOR = '#8b5cf6'; // violet-500
const TIME_COLOR = '#f59e0b'; // amber-500

const getColor = (tag: string) => {
  if (tag.startsWith('device_')) return DEVICE_COLOR;
  if (tag.startsWith('age_')) return AGE_COLOR;
  if (tag.startsWith('time_')) return TIME_COLOR;
  return '#94a3b8'; // fallback gray
};

export const OverviewProductivityChart = memo(function OverviewProductivityChart({ 
  deviceData, 
  ageData, 
  timeData 
}: OverviewProductivityChartProps) {
  const { hoveredEvidenceId, setHoveredEvidenceId } = useHover();

  // Combine all data into one array - memoized
  const allData: OverviewData[] = useMemo(() => {
    const combined = [
      ...deviceData.map(d => ({ label: d.device, tag: d.tag, evidenceId: d.evidenceId, pct: d.academicPct, n: d.n })),
      ...ageData.map(d => ({ label: d.ageGroup, tag: d.tag, evidenceId: d.evidenceId, pct: d.pct, n: d.n })),
      ...timeData.map(d => ({ label: d.period.split(' ')[0], tag: d.tag, evidenceId: d.evidenceId, pct: d.pct, n: d.n })),
    ];
    // Sort by percentage descending
    combined.sort((a, b) => b.pct - a.pct);
    return combined;
  }, [deviceData, ageData, timeData]);

  const handleMouseEnter = useCallback((evidenceId: string) => {
    setHoveredEvidenceId(evidenceId);
  }, [setHoveredEvidenceId]);

  const handleMouseLeave = useCallback(() => {
    setHoveredEvidenceId(null);
  }, [setHoveredEvidenceId]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-xl">
          <p className="font-semibold text-gray-900 mb-2">{data.label} <span className="text-gray-500 text-sm">(n={data.n})</span></p>
          <p className="text-sm text-gray-700">Academic/Work: <span className="font-semibold">{data.pct}%</span></p>
        </div>
      );
    }
    return null;
  };

  // Memoize cells to avoid recreating on every render
  const cells = useMemo(() => {
    return allData.map((entry, index) => {
      const isHighlighted = hoveredEvidenceId === entry.evidenceId;
      const opacity = hoveredEvidenceId === null || isHighlighted ? 1 : 0.25;
      const color = getColor(entry.tag);
      
      return <Cell key={`${entry.evidenceId}-${index}`} fill={color} opacity={opacity} style={{ transition: 'opacity 100ms ease-out' }} />;
    });
  }, [allData, hoveredEvidenceId]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={allData} layout="vertical" margin={{ top: 5, right: 10, bottom: 5, left: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis 
          type="number" 
          domain={[0, 100]}
          tick={{ fontSize: 10, fill: '#6b7280' }}
          height={25}
        />
        <YAxis 
          type="category" 
          dataKey="label" 
          width={90}
          tick={{ fontSize: 10, fill: '#374151' }}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
        <Bar 
          dataKey="pct"
          radius={[0, 4, 4, 0]}
          onMouseEnter={(entry: any) => handleMouseEnter(entry.evidenceId)}
          onMouseLeave={handleMouseLeave}
          animationDuration={300}
        >
          {cells}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
});
