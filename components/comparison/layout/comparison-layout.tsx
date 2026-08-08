'use client';

import { useState, useEffect } from 'react';
import { StoryId, Story, SummaryCardData } from '@/types/comparison';
import { StoryTabs } from './story-tabs';
import { StoryPanel } from '../story/story-panel';
import { EvidencePanel } from '../dashboard/evidence-panel';
import { ActionBar } from './action-bar';
import { HoverProvider, useHover } from '@/lib/comparison/hover-context';

interface ComparisonLayoutProps {
  stories: Story[];
  summaryCards: SummaryCardData[];
  deviceProductivityData: any[];
  ageProductivityData: any[];
  timeProductivityData: any[];
}

function ComparisonLayoutInner({ stories, summaryCards, deviceProductivityData, ageProductivityData, timeProductivityData }: ComparisonLayoutProps) {
  const [activeStory, setActiveStory] = useState<StoryId>('story-a');
  const { setHoveredEvidenceId } = useHover();

  const currentStory = stories.find((s) => s.id === activeStory) || stories[0];

  // Reset hover state when switching stories
  useEffect(() => {
    setHoveredEvidenceId(null);
  }, [activeStory, setHoveredEvidenceId]);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Top Navigation */}
      <StoryTabs activeStory={activeStory} onStoryChange={setActiveStory} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden pb-20">
        {/* Left Panel - Story */}
        <div className="w-full lg:w-2/5 lg:min-w-[380px] lg:max-w-[520px] border-r-2 border-gray-200">
          <StoryPanel story={currentStory} />
        </div>

        {/* Right Panel - Evidence */}
        <div className="w-full lg:flex-1 lg:min-w-0">
          <EvidencePanel 
            summaryCards={summaryCards} 
            deviceProductivityData={deviceProductivityData}
            ageProductivityData={ageProductivityData}
            timeProductivityData={timeProductivityData}
          />
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <ActionBar />
    </div>
  );
}

export function ComparisonLayout(props: ComparisonLayoutProps) {
  return (
    <HoverProvider>
      <ComparisonLayoutInner {...props} />
    </HoverProvider>
  );
}
