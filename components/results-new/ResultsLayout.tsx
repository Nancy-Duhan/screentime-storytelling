'use client';

import { CompletionSection } from './CompletionSection';
import { StoryRevealSection } from './StoryRevealSection';
import { StudyExplanationSection } from './StudyExplanationSection';
import { CompletionMessage } from './CompletionMessage';

export function ResultsLayout() {
  // In-person study - no participant ID required
  // Researcher will guide participants through the experience
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <CompletionSection />
        <StoryRevealSection />
        <StudyExplanationSection />
        <CompletionMessage />
      </div>
    </div>
  );
}
