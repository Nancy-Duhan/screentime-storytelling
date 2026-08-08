'use client';

import { motion } from 'framer-motion';

export function StudyExplanationSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.6 }}
      className="mb-12 max-w-3xl mx-auto"
    >
      {/* What was being studied */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          What were we studying?
        </h3>
        <p className="text-base text-gray-600 leading-relaxed text-center">
          This study explores how different storytelling approaches communicate
          the same screen-time data. We are interested in how readers perceive
          differences in humanness, comprehension, emotional connection, and
          overall story quality.
        </p>
      </div>

      {/* Why stories were anonymous */}
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl shadow-md p-8 border border-rose-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
          Why were the stories anonymous?
        </h3>
        <p className="text-base text-gray-600 leading-relaxed text-center">
          Story labels were hidden during the evaluation to reduce bias. This
          allowed you to judge each story based on the experience of reading it
          rather than knowing how it was created.
        </p>
      </div>
    </motion.div>
  );
}
