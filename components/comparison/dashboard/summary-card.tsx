'use client';

import { SummaryCardData } from '@/types/comparison';

interface SummaryCardProps {
  data: SummaryCardData;
}

export function SummaryCard({ data }: SummaryCardProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-gray-500 mb-1 truncate">{data.label}</p>
          <p className="text-lg font-semibold text-gray-900 truncate">{data.value}</p>
        </div>
        <div className="text-2xl opacity-70 flex-shrink-0">{data.icon}</div>
      </div>
    </div>
  );
}
