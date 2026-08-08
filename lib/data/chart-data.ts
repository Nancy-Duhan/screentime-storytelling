import { ScreenTimeRecord, SCREEN_TIME_ORDER, AGE_GROUP_ORDER } from '@/types/dataset';
import { countBy, groupByTwo } from './statistics';

// Prepare data for Occupation vs Screen Time (Grouped Bar Chart)
export function prepareOccupationScreenTimeData(data: ScreenTimeRecord[]) {
  const grouped = groupByTwo(data, 'Occupation', 'Average Screen Time');
  
  return SCREEN_TIME_ORDER.map((screenTime) => {
    const dataPoint: any = { screenTime };
    
    Object.keys(grouped).forEach((occupation) => {
      dataPoint[occupation] = grouped[occupation][screenTime] || 0;
    });
    
    return dataPoint;
  });
}

// Prepare data for Device Distribution (Donut Chart)
export function prepareDeviceDistributionData(data: ScreenTimeRecord[]) {
  const counts = countBy(data, 'Device');
  const total = data.length;
  
  return Object.entries(counts).map(([name, value]) => ({
    name,
    value,
    percentage: Math.round((value / total) * 100),
  }));
}

// Prepare data for Age Group vs Screen Time (Grouped Bar Chart)
export function prepareAgeScreenTimeData(data: ScreenTimeRecord[]) {
  const grouped = groupByTwo(data, 'Age Group', 'Average Screen Time');
  
  return AGE_GROUP_ORDER.map((ageGroup) => {
    const dataPoint: any = { ageGroup };
    
    SCREEN_TIME_ORDER.forEach((screenTime) => {
      dataPoint[screenTime] = grouped[ageGroup]?.[screenTime] || 0;
    });
    
    return dataPoint;
  });
}

// Prepare data for App Category Distribution (Bar Chart)
export function prepareAppCategoryData(data: ScreenTimeRecord[]) {
  const counts = countBy(data, 'App Category');
  
  return Object.entries(counts)
    .map(([category, count]) => ({
      category,
      count,
    }))
    .sort((a, b) => b.count - a.count); // Sort by count descending
}

// Prepare data for Screen Time Period Distribution (Bar Chart)
export function prepareTimePeriodData(data: ScreenTimeRecord[]) {
  const counts = countBy(data, 'Screen Time Period');
  
  const periodOrder = [
    'Morning (6 AM–12 PM)',
    'Afternoon (12 PM–6 PM)',
    'Evening (6 PM–10 PM)',
    'Late night (10 PM–6 AM)',
  ];
  
  return periodOrder.map((period) => ({
    period,
    count: counts[period] || 0,
  }));
}

// Prepare data for Age Group × App Category (Heatmap)
export function prepareAgeAppHeatmapData(data: ScreenTimeRecord[]) {
  const grouped = groupByTwo(data, 'Age Group', 'App Category');
  const result: any[] = [];
  
  AGE_GROUP_ORDER.forEach((ageGroup) => {
    if (grouped[ageGroup]) {
      Object.entries(grouped[ageGroup]).forEach(([appCategory, count]) => {
        result.push({
          ageGroup,
          appCategory,
          count,
        });
      });
    }
  });
  
  return result;
}

// === NEW PRODUCTIVITY ANALYSIS FUNCTIONS ===

const PRODUCTIVE_LABEL = 'Academic/Work-related';

// Prepare data for Device vs Productivity (Stacked Bar Chart)
export function prepareDeviceProductivityData(data: ScreenTimeRecord[]) {
  const devices = ['Laptop/PC', 'Smartphone'];
  
  return devices.map((device) => {
    const deviceRecords = data.filter(r => r.Device === device);
    const n = deviceRecords.length;
    const academicCount = deviceRecords.filter(r => r['Screen Activity'] === PRODUCTIVE_LABEL).length;
    const academicPct = n > 0 ? Math.round((academicCount / n) * 1000) / 10 : 0;
    const entertainmentPct = n > 0 ? Math.round(((n - academicCount) / n) * 1000) / 10 : 0;
    
    const tag = `device_${device.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
    const evidenceId = `${tag}_productivity`;
    
    return {
      device,
      tag,
      evidenceId,
      academicPct,
      entertainmentPct,
      n,
    };
  });
}

// Prepare data for Age Group vs Productivity (Bar Chart)
export function prepareAgeProductivityData(data: ScreenTimeRecord[]) {
  return AGE_GROUP_ORDER.map((ageGroup) => {
    const ageRecords = data.filter(r => r['Age Group'] === ageGroup);
    const n = ageRecords.length;
    const academicCount = ageRecords.filter(r => r['Screen Activity'] === PRODUCTIVE_LABEL).length;
    const pct = n > 0 ? Math.round((academicCount / n) * 1000) / 10 : 0;
    
    // Normalize age group for tag
    let normalized = ageGroup.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    if (normalized === '45_and_above') normalized = '45_plus';
    else if (normalized === 'below_18') normalized = 'below_18';
    
    const tag = `age_${normalized}`;
    const evidenceId = `${tag}_productivity`;
    
    return {
      ageGroup,
      tag,
      evidenceId,
      pct,
      n,
    };
  });
}

// Prepare data for Time Period vs Productivity (Line Chart)
export function prepareTimeProductivityData(data: ScreenTimeRecord[]) {
  const periodOrder = [
    'Morning (6 AM–12 PM)',
    'Afternoon (12 PM–6 PM)',
    'Evening (6 PM–10 PM)',
    'Late night (10 PM–6 AM)',
  ];
  
  const tagMap: Record<string, string> = {
    'Morning (6 AM–12 PM)': 'time_morning',
    'Afternoon (12 PM–6 PM)': 'time_afternoon',
    'Evening (6 PM–10 PM)': 'time_evening',
    'Late night (10 PM–6 AM)': 'time_late_night',
  };
  
  return periodOrder.map((period) => {
    const periodRecords = data.filter(r => r['Screen Time Period'] === period);
    const n = periodRecords.length;
    const academicCount = periodRecords.filter(r => r['Screen Activity'] === PRODUCTIVE_LABEL).length;
    const pct = n > 0 ? Math.round((academicCount / n) * 1000) / 10 : 0;
    
    const tag = tagMap[period];
    const evidenceId = `${tag}_productivity`;
    
    return {
      period,
      tag,
      evidenceId,
      pct,
      n,
    };
  });
}
