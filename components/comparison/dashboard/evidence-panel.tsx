'use client';

import { SummaryCardData } from '@/types/comparison';
import { DeviceProductivityChart } from '@/components/charts/device-productivity-chart';
import { AgeProductivityChart } from '@/components/charts/age-productivity-chart';
import { TimeProductivityChart } from '@/components/charts/time-productivity-chart';
import { OverviewProductivityChart } from '@/components/charts/overview-productivity-chart';
import { TimeHorizontalChart } from '@/components/charts/time-horizontal-chart';

interface EvidencePanelProps {
  summaryCards: SummaryCardData[];
  deviceProductivityData: any[];
  ageProductivityData: any[];
  timeProductivityData: any[];
}

export function EvidencePanel({ summaryCards, deviceProductivityData, ageProductivityData, timeProductivityData }: EvidencePanelProps) {
  return (
    <div className="h-full overflow-hidden bg-gradient-to-br from-gray-50 to-white flex flex-col">
      <div className="flex-1 overflow-y-auto px-8 py-8">
        {/* Header - Compact */}
        <div className="mb-6">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-2 font-medium">
            Visual Evidence
          </p>
          <p className="text-base text-gray-600">
            Hover over any highlighted number in the story to see its supporting evidence.
          </p>
        </div>

        {/* Visualization Grid - 2-column dashboard layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-5">
          {/* Row 1: Device and Age */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                Device and Screen Purpose
              </h3>
              <p className="text-xs text-gray-600 mb-3">
                Work-related use by device (n=198)
              </p>
              <div style={{ width: '100%', height: '240px' }}>
                <DeviceProductivityChart data={deviceProductivityData} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                Academic/Work Use by Age
              </h3>
              <p className="text-xs text-gray-600 mb-3">
                Work use increases with age (n=200)
              </p>
              <div style={{ width: '100%', height: '240px' }}>
                <AgeProductivityChart data={ageProductivityData} />
              </div>
            </div>
          </div>

          {/* Row 2: Time Charts */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                Use Throughout the Day
              </h3>
              <p className="text-xs text-gray-600 mb-3">
                Work time peaks in morning hours (n=200)
              </p>
              <div style={{ width: '100%', height: '240px' }}>
                <TimeProductivityChart data={timeProductivityData} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                Time Period Comparison
              </h3>
              <p className="text-xs text-gray-600 mb-3">
                Horizontal view by time period (n=200)
              </p>
              <div style={{ width: '100%', height: '240px' }}>
                <TimeHorizontalChart data={timeProductivityData} />
              </div>
            </div>
          </div>

          {/* Row 3: Overview Chart - Full Width */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                All Evidence at a Glance
              </h3>
              <p className="text-xs text-gray-600 mb-3">
                Complete ranking of work use across all categories (n=200)
              </p>
              <div style={{ width: '100%', height: '360px' }}>
                <OverviewProductivityChart 
                  deviceData={deviceProductivityData}
                  ageData={ageProductivityData}
                  timeData={timeProductivityData}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dataset Context Footer - Compact */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-1 font-medium">
            Dataset Context
          </p>
          <p className="text-xs text-gray-600">
            All charts computed from 200 participants across devices, age groups, and time periods
          </p>
        </div>
      </div>
    </div>
  );
}
