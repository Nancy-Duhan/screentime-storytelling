import Papa from 'papaparse';
import fs from 'fs/promises';
import path from 'path';
import { ScreenTimeRecord } from '@/types/dataset';

export async function loadScreenTimeData(): Promise<ScreenTimeRecord[]> {
  // Read CSV file from public directory
  const filePath = path.join(process.cwd(), 'public', 'data', 'screen_time_dataset.csv');
  const csvText = await fs.readFile(filePath, 'utf-8');
  
  const result = Papa.parse<ScreenTimeRecord>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header: string) => header.trim(),
  });
  
  if (result.errors.length > 0) {
    console.error('CSV parsing errors:', result.errors);
  }
  
  return result.data;
}
