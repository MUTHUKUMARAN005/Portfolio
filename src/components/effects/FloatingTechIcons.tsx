import { motion } from "framer-motion";

const icons = [
  { label: "Java", emoji: "☕", x: 8, y: 18, delay: 0 },
  { label: "React", emoji: "⚛️", x: 82, y: 12, delay: 0.5 },
  { label: "Spring", emoji: "🍃", x: 15, y: 72, delay: 1 },
  { label: "Docker", emoji: "🐳", x: 88, y: 68, delay: 1.5 },
  { label: "Git", emoji: "🔀", x: 5, y: 45, delay: 0.8 },
  { label: "K8s", emoji: "☸️", x: 90, y: 40, delay: 1.2 },
  { label: "AI", emoji: "🧠", x: 50, y: 8, delay: 0.3 },
  { label: "Cloud", emoji: "☁️", x: 70, y: 80, delay: 1.8 },
];

export function FloatingTechIcons() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {icons.map((icon) => (
        <motion.div
          key={icon.label}
          className="absolute flex h-12 w-12 items-center justify-center rounded-2xl glass text-lg md:h-14 md:w-14"
          style={{ left: `${icon.x}%`, top: `${icon.y}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.5, 0.9, 0.5],
            scale: 1,
            y: [0, -12, 0, 8, 0],
            rotate: [0, 6, -4, 0],
          }}
          transition={{
            opacity: { duration: 4, repeat: Infinity, delay: icon.delay },
            y: { duration: 6 + icon.delay, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: icon.delay },
            scale: { duration: 0.8, delay: icon.delay + 0.5 },
          }}
          title={icon.label}
        >
          <span className="select-none text-base md:text-lg">{icon.emoji}</span>
        </motion.div>
      ))}
    </div>
  );
}
