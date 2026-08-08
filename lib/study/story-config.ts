// Central configuration for Story A/B/C mapping
// This is the SINGLE source of truth for story origins

export type StoryApproach = 'human' | 'llm' | 'agent' | 'pending';

export interface StoryConfig {
  label: string;
  approach: StoryApproach;
  approachLabel: string;
  description: string;
}

export const storyMapping: Record<'A' | 'B' | 'C', StoryConfig> = {
  A: {
    label: 'Story A',
    approach: 'human',
    approachLabel: 'Human-written',
    description: 'A story written by a human using the same underlying screen-time dataset.',
  },
  B: {
    label: 'Story B',
    approach: 'llm',
    approachLabel: 'General LLM-generated',
    description: 'A story generated directly by a general-purpose large language model from the structured screen-time data.',
  },
  C: {
    label: 'Story C',
    approach: 'agent',
    approachLabel: 'Agentic LLM-generated',
    description: 'A story produced through an agentic LLM workflow designed to combine data analysis, narrative generation, refinement, and fact checking.',
  },
};

// Approach descriptions (used when approach is configured)
export const approachDescriptions: Record<Exclude<StoryApproach, 'pending'>, string> = {
  human: 'A story written by a human using the same underlying screen-time dataset.',
  llm: 'A story generated directly by a general-purpose large language model from the structured screen-time data.',
  agent: 'A story produced through an agentic LLM workflow designed to combine data analysis, narrative generation, refinement, and fact checking.',
};

// Approach labels
export const approachLabels: Record<Exclude<StoryApproach, 'pending'>, string> = {
  human: 'Human-written',
  llm: 'General LLM-generated',
  agent: 'Agentic LLM-generated',
};

// Helper function to get configured approach description
export function getApproachDescription(approach: StoryApproach): string {
  if (approach === 'pending') {
    return 'Story origin will be revealed after final study configuration.';
  }
  return approachDescriptions[approach];
}

// Helper function to get approach label
export function getApproachLabel(approach: StoryApproach): string {
  if (approach === 'pending') {
    return 'Origin Pending';
  }
  return approachLabels[approach];
}
