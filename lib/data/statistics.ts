import { ScreenTimeRecord } from '@/types/dataset';

// Calculate the most common value for a given field
export function getMostCommon(data: ScreenTimeRecord[], field: keyof ScreenTimeRecord): string {
  const counts: Record<string, number> = {};
  
  data.forEach((record) => {
    const value = record[field];
    if (value) {
      counts[value] = (counts[value] || 0) + 1;
    }
  });
  
  let maxCount = 0;
  let mostCommon = '';
  
  Object.entries(counts).forEach(([value, count]) => {
    if (count > maxCount) {
      maxCount = count;
      mostCommon = value;
    }
  });
  
  return mostCommon;
}

// Count occurrences of each value for a field
export function countBy(data: ScreenTimeRecord[], field: keyof ScreenTimeRecord): Record<string, number> {
  const counts: Record<string, number> = {};
  
  data.forEach((record) => {
    const value = record[field];
    if (value) {
      counts[value] = (counts[value] || 0) + 1;
    }
  });
  
  return counts;
}

// Group data by two fields (for cross-tabulation)
export function groupByTwo(
  data: ScreenTimeRecord[],
  field1: keyof ScreenTimeRecord,
  field2: keyof ScreenTimeRecord
): Record<string, Record<string, number>> {
  const result: Record<string, Record<string, number>> = {};
  
  data.forEach((record) => {
    const value1 = record[field1];
    const value2 = record[field2];
    
    if (value1 && value2) {
      if (!result[value1]) {
        result[value1] = {};
      }
      result[value1][value2] = (result[value1][value2] || 0) + 1;
    }
  });
  
  return result;
}

// Calculate percentage
export function calculatePercentage(count: number, total: number): number {
  return total > 0 ? Math.round((count / total) * 100) : 0;
}
