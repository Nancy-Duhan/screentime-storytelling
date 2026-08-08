'use client';

import { motion } from 'framer-motion';
import { storyMapping, getApproachLabel, getApproachDescription } from '@/lib/study/story-config';

export function StoryRevealSection() {
  const stories = [
    { id: 'A' as const, ...storyMapping.A },
    { id: 'B' as const, ...storyMapping.B },
    { id: 'C' as const, ...storyMapping.C },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="mb-12"
    >
      {/* Section title */}
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
        Behind the Stories
      </h2>

      {/* Intro text */}
      <p className="text-base text-gray-600 text-center mb-8 max-w-2xl mx-auto">
        Throughout the study, the three stories were kept anonymous so that you
        could judge them based only on how they communicated the data.
      </p>

      {/* Story cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
          >
            {/* Story label */}
            <div className="flex items-center justify-center mb-4">
              <span className="px-4 py-2 rounded-full bg-gradient-to-r from-rose-100 to-pink-100 text-rose-600 font-semibold text-lg">
                {story.label}
              </span>
            </div>

            {/* Approach label */}
            <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">
              {getApproachLabel(story.approach)}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-600 text-center leading-relaxed">
              {getApproachDescription(story.approach)}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
