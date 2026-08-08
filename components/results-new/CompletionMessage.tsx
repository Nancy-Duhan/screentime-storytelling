'use client';

import { motion } from 'framer-motion';

export function CompletionMessage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className="text-center pb-16"
    >
      <p className="text-lg font-medium text-gray-700 mb-2">
        End of Experience
      </p>
      <p className="text-base text-gray-500">
        The researcher will now continue with questions about your experience.
      </p>

      {/* Subtle completion icon */}
      <div className="mt-8 flex justify-center">
        <svg
          className="w-12 h-12 text-rose-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
    </motion.div>
  );
}
