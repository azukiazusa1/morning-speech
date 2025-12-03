import { motion } from "framer-motion";

export function RippleEffect({ x, y }) {
  return (
    <motion.span
      initial={{ scale: 0, opacity: 1 }}
      animate={{ scale: 4, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute rounded-full bg-psychedelic-emerald"
      style={{
        left: x,
        top: y,
        width: 50,
        height: 50,
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
      }}
    />
  );
}
