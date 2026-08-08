'use client';

import { useRouter } from 'next/navigation';

export function ActionBar() {
  const router = useRouter();

  const handleContinue = () => {
    router.push('/results');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-white rounded-t-3xl shadow-lg border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Text */}
          <p className="text-base text-gray-700 font-medium text-center sm:text-left">
            After exploring the stories, continue to see what's behind them.
          </p>

          {/* Button */}
          <button
            onClick={handleContinue}
            className="px-8 py-3 rounded-full font-medium text-base bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:from-rose-500 hover:to-pink-500 hover:shadow-lg transition-all duration-200 whitespace-nowrap"
          >
            Continue to Reveal →
          </button>
        </div>
      </div>
    </div>
  );
}
