'use client';

import { motion } from 'framer-motion';

interface ChoiceButtonsProps {
  visible: boolean;
  onIgnore: () => void;
  onCheck: () => void;
}

export function ChoiceButtons({ visible, onIgnore, onCheck }: ChoiceButtonsProps) {
  if (!visible) return null;

  return (
    <motion.div
      className="fixed bottom-[12%] left-1/2 -translate-x-1/2 z-50 flex flex-col gap-4 w-full max-w-xl px-6"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: 0.3,
        type: 'spring',
        stiffness: 200,
        damping: 20,
      }}
    >
      {/* Stay Focused button */}
      <motion.button
        onClick={onIgnore}
        className="group relative px-8 py-4 rounded-full text-gray-700 font-semibold text-base shadow-lg overflow-hidden border-2 border-gray-200"
        style={{
          background: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)',
        }}
        whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        {/* Button content */}
        <div className="relative z-10 flex items-center justify-center gap-3">
          <span className="text-2xl">📚</span>
          <span>Ignore Fun, Today I'm Studying</span>
        </div>

        {/* Hover effect */}
        <motion.div
          className="absolute inset-0 bg-white"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.3 }}
          transition={{ duration: 0.3 }}
        />

        {/* Ripple effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)',
          }}
          initial={{ scale: 0, opacity: 0 }}
          whileTap={{ scale: 2, opacity: [0, 1, 0] }}
          transition={{ duration: 0.6 }}
        />
      </motion.button>

      {/* Check phone button */}
      <motion.button
        onClick={onCheck}
        className="group relative px-8 py-4 rounded-full text-white font-semibold text-base shadow-lg overflow-hidden border-2 border-transparent"
        style={{
          background: 'linear-gradient(135deg, #FFCCCB 0%, #FFB3B2 100%)',
        }}
        whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        {/* Button content */}
        <div className="relative z-10 flex items-center justify-center gap-3">
          <span className="text-2xl">📱</span>
          <span>Check My Phone</span>
        </div>

        {/* Hover effect */}
        <motion.div
          className="absolute inset-0 bg-white"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.2 }}
          transition={{ duration: 0.3 }}
        />

        {/* Ripple effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)',
          }}
          initial={{ scale: 0, opacity: 0 }}
          whileTap={{ scale: 2, opacity: [0, 1, 0] }}
          transition={{ duration: 0.6 }}
        />
      </motion.button>
    </motion.div>
  );
}
