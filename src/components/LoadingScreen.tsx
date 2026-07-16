import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.classList.add("loading");
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 6;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          document.body.classList.remove("loading");
          setTimeout(onComplete, 500);
        }, 350);
      }
      setProgress(Math.min(p, 100));
    }, 120);
    return () => {
      clearInterval(interval);
      document.body.classList.remove("loading");
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050a]"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Rotating gradient ring */}
          <div className="relative mb-10 flex h-28 w-28 items-center justify-center">
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #22d3ee, #3b82f6)",
                padding: 2,
                mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="flex h-16 w-16 items-center justify-center rounded-2xl glass-strong text-xl font-bold gradient-text"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              MN
            </motion.div>
          </div>

          <motion.p
            className="mb-6 text-sm font-medium tracking-[0.25em] text-slate-400 uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Loading Portfolio
          </motion.p>

          <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #22d3ee)",
                boxShadow: "0 0 12px rgba(139,92,246,0.6)",
              }}
            />
          </div>
          <p className="mt-3 font-mono text-xs text-slate-500">{Math.round(progress)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
