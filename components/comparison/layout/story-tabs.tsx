'use client';

import { StoryId } from '@/types/comparison';

interface StoryTabsProps {
  activeStory: StoryId;
  onStoryChange: (storyId: StoryId) => void;
}

export function StoryTabs({ activeStory, onStoryChange }: StoryTabsProps) {
  const stories: { id: StoryId; label: string }[] = [
    { id: 'story-a', label: 'Story A' },
    { id: 'story-b', label: 'Story B' },
    { id: 'story-c', label: 'Story C' },
  ];

  return (
    <div className="flex gap-2 px-8 py-5 bg-white border-b border-gray-200">
      {stories.map((story) => (
        <button
          key={story.id}
          onClick={() => onStoryChange(story.id)}
          className={`
            px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-200
            ${
              activeStory === story.id
                ? 'bg-[#FFB3B3] text-white shadow-sm'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-800'
            }
          `}
        >
          {story.label}
        </button>
      ))}
    </div>
  );
}
