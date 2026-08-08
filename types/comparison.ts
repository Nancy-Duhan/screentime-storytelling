// Story types
export type StoryId = 'story-a' | 'story-b' | 'story-c';

export interface TextSegment {
  text: string;
  tag: string | null; // Legacy - kept for backwards compatibility
  evidenceId?: string | null; // New: unique evidence identifier
}

export interface Sentence {
  id: string;
  text?: string; // Legacy support
  segments?: TextSegment[];
  metadata?: {
    chartId?: string;
    highlight?: string | string[];
    tags?: string[];
  };
}

export interface Story {
  id: StoryId;
  title: string;
  sentences: Sentence[];
}

// Summary card types
export interface SummaryCardData {
  id: string;
  label: string;
  value: string;
  icon: string;
}

// Chart types
export interface ChartCardData {
  id: string;
  title: string;
  size: 'small' | 'medium' | 'large';
}
