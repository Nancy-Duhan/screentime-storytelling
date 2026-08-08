'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { useHover } from '@/lib/comparison/hover-context';
import { useMemo, useCallback, memo } from 'react';

interface DeviceProductivityData {
  device: string;
  tag: string;
  evidenceId: string;
  academicPct: number;
  entertainmentPct: number;
  n: number;
}

interface DeviceProductivityChartProps {
  data: DeviceProductivityData[];
}

// Consistent color for device category
const DEVICE_COLOR = '#ef4444'; // red-500
const DEVICE_ENTERTAINMENT_COLOR = '#86efac'; // green-300

export const DeviceProductivityChart = memo(function DeviceProductivityChart({ data }: DeviceProductivityChartProps) {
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
          <p className="font-semibold text-gray-900 mb-2">{data.device} <span className="text-gray-500 text-sm">(n={data.n})</span></p>
          <p className="text-sm text-gray-700">Academic/Work: <span className="font-semibold">{data.academicPct}%</span></p>
          <p className="text-sm text-gray-700">Entertainment: <span className="font-semibold">{data.entertainmentPct}%</span></p>
        </div>
      );
    }
    return null;
  };

  // Memoize cells to avoid recreating on every render
  const academicCells = useMemo(() => {
    return data.map((entry) => {
      const isHighlighted = hoveredEvidenceId === entry.evidenceId;
      const opacity = hoveredEvidenceId === null || isHighlighted ? 1 : 0.25;
      return <Cell key={entry.evidenceId} fill={DEVICE_COLOR} opacity={opacity} style={{ transition: 'opacity 100ms ease-out' }} />;
    });
  }, [data, hoveredEvidenceId]);

  const entertainmentCells = useMemo(() => {
    return data.map((entry) => {
      const isHighlighted = hoveredEvidenceId === entry.evidenceId;
      const opacity = hoveredEvidenceId === null || isHighlighted ? 1 : 0.25;
      return <Cell key={entry.evidenceId} fill={DEVICE_ENTERTAINMENT_COLOR} opacity={opacity} style={{ transition: 'opacity 100ms ease-out' }} />;
    });
  }, [data, hoveredEvidenceId]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 10, bottom: 30, left: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis 
          type="number" 
          domain={[0, 100]} 
          tick={{ fontSize: 10, fill: '#6b7280' }}
          height={25}
        />
        <YAxis 
          type="category" 
          dataKey="device" 
          width={85} 
          tick={{ fontSize: 11, fill: '#374151' }}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
        <Legend 
          wrapperStyle={{ paddingTop: '8px' }}
          iconType="circle"
          iconSize={6}
          layout="horizontal"
          align="center"
          verticalAlign="bottom"
        />
        <Bar 
          dataKey="entertainmentPct" 
          stackId="a" 
          name="Entertainment"
          fill={DEVICE_ENTERTAINMENT_COLOR}
          radius={[0, 0, 0, 0]}
          onMouseEnter={(entry: any) => handleMouseEnter(entry.evidenceId)}
          onMouseLeave={handleMouseLeave}
          animationDuration={300}
        >
          {entertainmentCells}
        </Bar>
        <Bar 
          dataKey="academicPct" 
          stackId="a" 
          name="Work"
          fill={DEVICE_COLOR}
          radius={[0, 4, 4, 0]}
          onMouseEnter={(entry: any) => handleMouseEnter(entry.evidenceId)}
          onMouseLeave={handleMouseLeave}
          animationDuration={300}
        >
          {academicCells}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
});
