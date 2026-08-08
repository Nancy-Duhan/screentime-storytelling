'use client';

import { motion } from 'framer-motion';

export function CompletionSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      {/* Success icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-rose-100 to-pink-100 mb-6"
      >
        <svg
          className="w-10 h-10 text-rose-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </motion.div>

      {/* Thank you message */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Thank you for participating!
      </h1>

      <p className="text-lg text-gray-600 mb-2">
        Your responses have been recorded successfully.
      </p>

      <p className="text-base text-gray-500">
        You've completed the Screen Time Data Storytelling study.
      </p>
    </motion.div>
  );
}
