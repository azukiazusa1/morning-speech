import { motion, AnimatePresence } from "framer-motion";

export function ProgressIndicator({ unlockedCount, totalSections }) {
  const percentage = (unlockedCount / totalSections) * 100;
  const isComplete = unlockedCount === totalSections;

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed top-4 right-4 z-50 bg-black bg-opacity-80 backdrop-blur-md px-6 py-3 rounded-full neon-border"
        >
          <div className="flex items-center gap-3">
            {/* Circular progress */}
            <div className="relative w-10 h-10">
              <svg className="w-10 h-10 transform -rotate-90">
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  stroke="rgba(34, 197, 94, 0.2)"
                  strokeWidth="3"
                  fill="none"
                />
                <motion.circle
                  cx="20"
                  cy="20"
                  r="16"
                  stroke="#22c55e"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: percentage / 100 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{
                    strokeDasharray: 100.48,
                    strokeDashoffset: 100.48 * (1 - percentage / 100),
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-psychedelic-emerald">
                  {unlockedCount}
                </span>
              </div>
            </div>

            {/* Text */}
            <div className="text-sm">
              <p className="text-white font-semibold">
                {unlockedCount}/{totalSections}
              </p>
              <p className="text-gray-400 text-xs">セクション</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
