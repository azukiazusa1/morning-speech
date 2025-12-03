import { motion, AnimatePresence } from "framer-motion";

export function LockedSection({ children, isLocked, sectionRef }) {
  return (
    <div className="relative" ref={sectionRef}>
      <AnimatePresence>
        {isLocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-md"
            style={{ minHeight: "50vh" }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ delay: 0.2, type: "spring", damping: 15 }}
              className="text-center px-8"
            >
              <div className="text-6xl mb-6">🔒</div>
              <p className="text-2xl md:text-3xl font-bold text-white mb-4">
                ロック中
              </p>
              <p className="text-lg text-gray-300">
                前のセクションを解放してください
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={isLocked ? "pointer-events-none select-none" : ""}>
        {children}
      </div>
    </div>
  );
}
