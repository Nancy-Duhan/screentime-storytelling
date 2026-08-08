'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useHover } from '@/lib/comparison/hover-context';
import { useMemo, useCallback, memo } from 'react';

interface TimeProductivityData {
  period: string;
  tag: string;
  evidenceId: string;
  pct: number;
  n: number;
}

interface TimeHorizontalChartProps {
  data: TimeProductivityData[];
}

// Consistent color for time category
const TIME_COLOR = '#f59e0b'; // amber-500

export const TimeHorizontalChart = memo(function TimeHorizontalChart({ data }: TimeHorizontalChartProps) {
  const { hoveredEvidenceId, setHoveredEvidenceId } = useHover();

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
          <p className="font-semibold text-gray-900 mb-2">{data.period} <span className="text-gray-500 text-sm">(n={data.n})</span></p>
          <p className="text-sm text-gray-700">Academic/Work: <span className="font-semibold">{data.pct}%</span></p>
        </div>
      );
    }
    return null;
  };

  // Shorten period labels
  const formatPeriod = (period: string) => {
    const parts = period.split(' ');
    return parts[0]; // "Morning", "Afternoon", "Evening", "Late"
  };

  // Memoize cells to avoid recreating on every render
  const cells = useMemo(() => {
    return data.map((entry) => {
      const isHighlighted = hoveredEvidenceId === entry.evidenceId;
      const opacity = hoveredEvidenceId === null || isHighlighted ? 1 : 0.25;
      return <Cell key={entry.evidenceId} fill={TIME_COLOR} opacity={opacity} style={{ transition: 'opacity 100ms ease-out' }} />;
    });
  }, [data, hoveredEvidenceId]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 10, bottom: 42, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis 
          type="category" 
          dataKey="period"
          tickFormatter={formatPeriod}
          tick={{ fontSize: 10, fill: '#374151' }}
          angle={-20}
          textAnchor="end"
          height={52}
        />
        <YAxis 
          type="number"
          domain={[0, 100]}
          label={{ 
            value: 'Work use (%)', 
            angle: -90, 
            position: 'insideLeft',
            style: { textAnchor: 'middle', fontSize: 9 },
            dx: -8,
          }}
          tick={{ fontSize: 10, fill: '#6b7280' }}
          width={45}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
        <Bar 
          dataKey="pct"
          radius={[4, 4, 0, 0]}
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
