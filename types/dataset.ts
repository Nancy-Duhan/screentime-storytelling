// Screen time dataset types based on actual CSV structure
export interface ScreenTimeRecord {
  'Age Group': string;
  'Gender': string;
  'Education Level': string;
  'Occupation': string;
  'Average Screen Time': string;
  'Device': string;
  'Screen Activity': string;
  'App Category': string;
  'Screen Time Period': string;
}

// Ordered screen time categories (must maintain this order)
export const SCREEN_TIME_ORDER = [
  'Less than 2',
  '2–4',
  '4–6',
  '6–8',
  '8-10',
  'More than 10',
] as const;

// Age group order
export const AGE_GROUP_ORDER = [
  'Below 18',
  '18–24',
  '25–34',
  '35–44',
  '45 and above',
] as const;
