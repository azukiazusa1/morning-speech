import { motion } from "framer-motion";
import { useState } from "react";
import { buttonVariants } from "../animations/variants";
import { RippleEffect } from "./RippleEffect";

export function UnlockButton({ onClick, onAnimationComplete }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    // Get click position
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Add ripple
    const newRipple = {
      id: Date.now(),
      x,
      y,
    };
    setRipples((prev) => [...prev, newRipple]);

    // Remove ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    // Call the unlock action
    onClick();
  };

  return (
    <div className="flex justify-center py-12">
      <motion.button
        variants={buttonVariants}
        initial="idle"
        whileHover="hover"
        whileTap="tap"
        animate="idle"
        onClick={handleClick}
        onAnimationComplete={onAnimationComplete}
        className="relative overflow-hidden bg-gradient-to-r from-psychedelic-emerald to-psychedelic-lime text-white font-bold text-xl md:text-2xl px-12 py-6 rounded-full shadow-lg neon-border cursor-pointer"
        aria-label="次のセクションを解放"
      >
        <span className="relative z-10 flex items-center gap-3">
          続ける
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </span>

        {/* Render ripple effects */}
        {ripples.map((ripple) => (
          <RippleEffect key={ripple.id} x={ripple.x} y={ripple.y} />
        ))}
      </motion.button>
    </div>
  );
}
