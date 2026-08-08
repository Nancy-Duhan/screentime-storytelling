'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

interface ChoiceInsightModalProps {
  visible: boolean;
  choice: 'ignore' | 'check' | null;
}

export function ChoiceInsightModal({ visible, choice }: ChoiceInsightModalProps) {
  const router = useRouter();

  const handleContinue = () => {
    if (!choice) return;

    // Store decision in sessionStorage for in-person study tracking
    sessionStorage.setItem('userDecision', choice);

    // Navigate to comparison page
    router.push('/comparison');
  };

  if (!choice) return null;

  const isIgnore = choice === 'ignore';

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Background Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm"
            onClick={handleContinue}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25,
            }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-gray-100">
              {/* Title */}
              <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                {isIgnore
                  ? 'You chose to ignore the notification.'
                  : 'You chose to check your phone.'}
              </h2>

              {/* Body */}
              <p className="text-base text-gray-600 mb-8 text-center leading-relaxed">
                {isIgnore
                  ? 'In our dataset, approximately 35% of students ignored notifications while studying, while the remaining participants checked their phones.'
                  : 'In our dataset, approximately 65% of students checked their phones during study sessions.'}
              </p>

              {/* Button */}
              <button
                onClick={handleContinue}
                className="w-full px-8 py-4 rounded-full font-medium text-base bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:from-rose-500 hover:to-pink-500 hover:shadow-lg transition-all duration-200"
              >
                Explore the Stories →
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
