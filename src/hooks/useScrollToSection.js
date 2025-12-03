import { useCallback } from "react";

export function useScrollToSection() {
  const scrollToSection = useCallback((sectionRef) => {
    if (sectionRef && sectionRef.current) {
      const offset = 80; // Account for any fixed headers/progress indicator
      const elementPosition = sectionRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }, []);

  return scrollToSection;
}
