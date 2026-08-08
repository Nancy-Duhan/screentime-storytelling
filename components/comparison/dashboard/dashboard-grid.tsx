'use client';

import { ChartCardData } from '@/types/comparison';
import { ChartCard } from './chart-card';
import { ReactNode } from 'react';

interface DashboardGridProps {
  charts: ChartCardData[];
  chartComponents: Record<string, ReactNode>;
}

export function DashboardGrid({ charts, chartComponents }: DashboardGridProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {charts.map((chart) => (
        <div
          key={chart.id}
          className={chart.size === 'large' ? 'lg:col-span-2' : ''}
        >
          <ChartCard data={chart} chart={chartComponents[chart.id]} />
        </div>
      ))}
    </div>
  );
}
