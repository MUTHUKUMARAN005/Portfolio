import { motion, useSpring } from "framer-motion";
import { useScrollProgress } from "../../hooks/useScrollProgress";

export function ScrollProgress() {
  const { progress } = useScrollProgress();
  const spring = useSpring(progress, { stiffness: 100, damping: 25 });

  return (
    <div
      className="fixed right-3 top-1/2 z-50 hidden h-40 w-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/10 md:right-5 md:block"
      aria-hidden
    >
      <motion.div
        className="absolute bottom-0 left-0 w-full origin-bottom rounded-full"
        style={{
          height: "100%",
          scaleY: spring,
          background: "linear-gradient(180deg, #22d3ee, #8b5cf6, #3b82f6)",
          boxShadow: "0 0 12px rgba(139,92,246,0.6)",
        }}
      />
      <motion.div
        className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white"
        style={{
          top: `calc(${progress * 100}% - 5px)`,
          boxShadow: "0 0 12px rgba(167,139,250,0.9)",
        }}
      />
    </div>
  );
}
