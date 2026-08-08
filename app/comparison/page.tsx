import { ComparisonLayout } from '@/components/comparison/layout/comparison-layout';
import { placeholderStories } from '@/lib/comparison/placeholder-data';
import { loadScreenTimeData } from '@/lib/data/csv-loader';
import { getMostCommon } from '@/lib/data/statistics';
import {
  prepareDeviceProductivityData,
  prepareAgeProductivityData,
  prepareTimeProductivityData,
} from '@/lib/data/chart-data';
import { SummaryCardData } from '@/types/comparison';

export default async function ComparisonPage() {
  // Load real data from CSV
  const data = await loadScreenTimeData();

  // Calculate summary statistics
  const mostCommonDevice = getMostCommon(data, 'Device');
  const mostCommonOccupation = getMostCommon(data, 'Occupation');
  const peakTimePeriod = getMostCommon(data, 'Screen Time Period');
  const topAppCategory = getMostCommon(data, 'App Category');

  // Create summary cards with real data
  const summaryCards: SummaryCardData[] = [
    {
      id: 'device',
      label: 'Most Common Device',
      value: mostCommonDevice,
      icon: '📱',
    },
    {
      id: 'occupation',
      label: 'Most Common Occupation',
      value: mostCommonOccupation,
      icon: '🎓',
    },
    {
      id: 'time',
      label: 'Peak Usage Time',
      value: peakTimePeriod.replace(' (6 PM–10 PM)', '').replace(' (12 PM–6 PM)', '').replace(' (6 AM–12 PM)', '').replace(' (10 PM–6 AM)', ''),
      icon: '🌆',
    },
    {
      id: 'app',
      label: 'Top App Category',
      value: topAppCategory.split('(')[0].trim(),
      icon: '💬',
    },
  ];

  // Prepare productivity chart data
  const deviceProductivityData = prepareDeviceProductivityData(data);
  const ageProductivityData = prepareAgeProductivityData(data);
  const timeProductivityData = prepareTimeProductivityData(data);

  return (
    <ComparisonLayout
      stories={placeholderStories}
      summaryCards={summaryCards}
      deviceProductivityData={deviceProductivityData}
      ageProductivityData={ageProductivityData}
      timeProductivityData={timeProductivityData}
    />
  );
}
