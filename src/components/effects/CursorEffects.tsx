import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useSmoothMouse } from "../../hooks/useMousePosition";

export function CursorEffects() {
  const smooth = useSmoothMouse(0.15);
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const scale = useMotionValue(1);
  const springScale = useSpring(scale, { stiffness: 300, damping: 25 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest("a, button, [data-magnetic], input, textarea, [role='button']");
      setHovering(!!interactive);
      scale.set(interactive ? 2.2 : 1);
    };

    document.addEventListener("mouseover", onOver);
    return () => {
      document.removeEventListener("mouseover", onOver);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [scale]);

  if (!enabled) return null;

  return (
    <>
      <div
        className="cursor-spotlight"
        style={{ left: smooth.x, top: smooth.y }}
        aria-hidden
      />
      <motion.div
        className="custom-cursor"
        style={{
          left: 0,
          top: 0,
          x: smooth.x - 6,
          y: smooth.y - 6,
          width: 12,
          height: 12,
          background: hovering ? "rgba(167, 139, 250, 0.9)" : "rgba(255,255,255,0.9)",
          scale: springScale,
          boxShadow: hovering
            ? "0 0 24px rgba(139, 92, 246, 0.8)"
            : "0 0 12px rgba(255,255,255,0.4)",
        }}
        aria-hidden
      />
      <motion.div
        className="custom-cursor"
        style={{
          left: 0,
          top: 0,
          x: smooth.x - 20,
          y: smooth.y - 20,
          width: 40,
          height: 40,
          border: "1px solid rgba(167, 139, 250, 0.45)",
          background: "transparent",
          scale: springScale,
          opacity: 0.6,
        }}
        aria-hidden
      />
    </>
  );
}
