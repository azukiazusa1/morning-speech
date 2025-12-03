import { useState, useCallback } from "react";

const TOTAL_SECTIONS = 7;

export function useUnlockedSections() {
  const [unlockedSections, setUnlockedSections] = useState(new Set([0]));
  const [showConfetti, setShowConfetti] = useState(false);

  const unlockNext = useCallback(() => {
    const currentMax = Math.max(...unlockedSections);
    const nextSection = currentMax + 1;

    if (nextSection < TOTAL_SECTIONS) {
      setUnlockedSections((prev) => new Set([...prev, nextSection]));
      setShowConfetti(true);

      // Hide confetti after animation
      setTimeout(() => setShowConfetti(false), 2500);

      return nextSection;
    }

    return null;
  }, [unlockedSections]);

  const isUnlocked = useCallback(
    (sectionIndex) => {
      return unlockedSections.has(sectionIndex);
    },
    [unlockedSections],
  );

  const hasNext = useCallback(() => {
    const currentMax = Math.max(...unlockedSections);
    return currentMax < TOTAL_SECTIONS - 1;
  }, [unlockedSections]);

  return {
    unlockedSections,
    unlockNext,
    isUnlocked,
    hasNext,
    showConfetti,
    totalSections: TOTAL_SECTIONS,
    unlockedCount: unlockedSections.size,
  };
}
