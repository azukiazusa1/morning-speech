// Animation configuration
export const animationConfig = {
  sectionEnter: { duration: 0.5, ease: "easeOut" },
  cardPop: { type: "spring", damping: 15, stiffness: 200 },
  stagger: 0.15,
  buttonClick: { type: "spring", damping: 10, stiffness: 400 },
  ripple: { duration: 0.6, ease: "easeOut" },
  confetti: { duration: 2 },
};

// Section animation variants
export const sectionVariants = {
  slideInLeft: {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", damping: 15, stiffness: 200 },
    },
  },
  slideInRight: {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", damping: 15, stiffness: 200 },
    },
  },
  fadeInUp: {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: animationConfig.sectionEnter,
    },
  },
  fadeInDown: {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: animationConfig.sectionEnter,
    },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: animationConfig.cardPop,
    },
  },
  popIn: {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: animationConfig.cardPop,
    },
  },
  zoomIn: {
    hidden: { opacity: 0, scale: 0.5, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", damping: 12, stiffness: 150 },
    },
  },
};

// Container variants for stagger animations
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: animationConfig.stagger,
      delayChildren: 0.1,
    },
  },
};

// Item variants for stagger children
export const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: animationConfig.cardPop,
  },
};

// Button animation variants
export const buttonVariants = {
  idle: {
    scale: 1,
    boxShadow: "0 0 20px rgba(34, 197, 94, 0.5)",
  },
  hover: {
    scale: 1.05,
    boxShadow: "0 0 30px rgba(34, 197, 94, 0.8)",
    transition: { duration: 0.2 },
  },
  tap: {
    scale: 0.95,
    transition: animationConfig.buttonClick,
  },
};
