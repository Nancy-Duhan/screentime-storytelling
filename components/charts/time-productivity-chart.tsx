'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Dot } from 'recharts';
import { useHover } from '@/lib/comparison/hover-context';
import { useCallback, memo } from 'react';

interface TimeProductivityData {
  period: string;
  tag: string;
  evidenceId: string;
  pct: number;
  n: number;
}

interface TimeProductivityChartProps {
  data: TimeProductivityData[];
}

// Consistent color for time category
const TIME_COLOR = '#f59e0b'; // amber-500

export const TimeProductivityChart = memo(function TimeProductivityChart({ data }: TimeProductivityChartProps) {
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

  const CustomDot = useCallback((props: any) => {
    const { cx, cy, payload } = props;
    const isHighlighted = hoveredEvidenceId === payload.evidenceId;
    const opacity = hoveredEvidenceId === null || isHighlighted ? 1 : 0.25;
    
    return (
      <circle
        cx={cx}
        cy={cy}
        r={7}
        fill="#fbbf24"
        stroke={TIME_COLOR}
        strokeWidth={3}
        opacity={opacity}
        onMouseEnter={() => handleMouseEnter(payload.evidenceId)}
        onMouseLeave={handleMouseLeave}
        style={{ cursor: 'pointer', transition: 'opacity 100ms ease-out' }}
      />
    );
  }, [hoveredEvidenceId, handleMouseEnter, handleMouseLeave]);

  // Shorten period labels for x-axis
  const formatPeriod = (period: string) => {
    return period.split(' ')[0]; // "Morning", "Afternoon", "Evening", "Late"
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 10, bottom: 38, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis 
          dataKey="period" 
          tickFormatter={formatPeriod}
          tick={{ fontSize: 10, fill: '#374151' }}
          angle={-20}
          textAnchor="end"
          height={48}
        />
        <YAxis 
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
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="linear" 
          dataKey="pct" 
          stroke={TIME_COLOR} 
          strokeWidth={3}
          dot={<CustomDot />}
        />
      </LineChart>
    </ResponsiveContainer>
  );
});
