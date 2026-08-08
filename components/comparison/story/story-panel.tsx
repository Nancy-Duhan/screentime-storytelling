'use client';

import { Story } from '@/types/comparison';
import { Sentence } from './sentence';

interface StoryPanelProps {
  story: Story;
}

export function StoryPanel({ story }: StoryPanelProps) {
  return (
    <div className="h-full overflow-y-auto bg-[#FFF8F0]">
      <div className="px-12 py-10 max-w-2xl">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-8">
          Story
        </h2>

        {/* Story content as natural paragraphs */}
        <div className="prose prose-lg max-w-none">
          <div className="space-y-6 leading-relaxed text-gray-800" style={{ lineHeight: '1.8' }}>
            {story.sentences.map((sentence) => (
              <Sentence key={sentence.id} sentence={sentence} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
