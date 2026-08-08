'use client';

import { ChartCardData } from '@/types/comparison';
import { ReactNode } from 'react';

interface ChartCardProps {
  data: ChartCardData;
  chart?: ReactNode;
}

export function ChartCard({ data, chart }: ChartCardProps) {
  const sizeClasses = {
    small: 'h-48',
    medium: 'h-56',
    large: 'h-64',
  };

  return (
    <div className={`bg-white rounded-xl p-5 shadow-sm border border-gray-100 ${sizeClasses[data.size]}`}>
      {/* Chart Title */}
      <h3 className="text-sm font-semibold text-gray-800 mb-3">{data.title}</h3>
      
      {/* Chart Content */}
      <div className="h-[calc(100%-2rem)]">
        {chart || (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
            <div className="text-center">
              <div className="text-3xl mb-1">📊</div>
              <p className="text-xs text-gray-500">Loading chart...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
