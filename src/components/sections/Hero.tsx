import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { personal } from "../../data/content";
import { MagneticButton } from "../ui/MagneticButton";
import { FloatingTechIcons } from "../effects/FloatingTechIcons";

function TypewriterRoles() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const role = personal.roles[index];
    const speed = deleting ? 40 : 70;
    const pause = deleting ? 400 : 1800;

    if (!deleting && text === role) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % personal.roles.length);
      return;
    }

    const t = setTimeout(() => {
      setText((prev) =>
        deleting ? role.slice(0, prev.length - 1) : role.slice(0, prev.length + 1)
      );
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, index]);

  return (
    <span className="inline-flex min-h-[1.2em] items-center">
      <span className="gradient-text-bright font-semibold">{text}</span>
      <motion.span
        className="ml-0.5 inline-block h-[1.05em] w-[2px] bg-cyan-400"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.7, repeat: Infinity }}
      />
    </span>
  );
}

function WordReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className="inline">
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.7,
              delay: delay + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <FloatingTechIcons />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:px-6 lg:grid-cols-2 lg:gap-8">
        {/* Left */}
        <div className="order-2 lg:order-1">
          <AnimatePresence>
            {ready && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-slate-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <Sparkles size={14} className="text-violet-400" />
                  Available for opportunities
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                </motion.div>

                <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-[3.75rem]">
                  <span className="block text-slate-300">
                    <WordReveal text="Hi, I'm" delay={0.25} />
                  </span>
                  <span className="mt-2 block">
                    <WordReveal text={personal.name} delay={0.45} />
                  </span>
                </h1>

                <motion.div
                  className="mt-5 text-xl font-medium text-slate-300 sm:text-2xl"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                >
                  <TypewriterRoles />
                </motion.div>

                <motion.p
                  className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.05, duration: 0.6 }}
                >
                  {personal.tagline}
                </motion.p>

                <motion.div
                  className="mt-9 flex flex-wrap items-center gap-4"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  <MagneticButton href="#projects" variant="primary">
                    View Projects
                    <ArrowDown size={16} className="opacity-80" />
                  </MagneticButton>
                  <MagneticButton
                    href={personal.resumeUrl}
                    variant="glow"
                    ariaLabel="Download Resume"
                  >
                    <Download size={16} />
                    Download Resume
                  </MagneticButton>
                </motion.div>

                <motion.div
                  className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 }}
                >
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    {personal.location}
                  </span>
                  <a
                    href={`mailto:${personal.email}`}
                    className="transition hover:text-violet-300"
                  >
                    {personal.email}
                  </a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right — floating workspace */}
        <div className="order-1 lg:order-2">
          {ready && (
            <motion.div
              className="relative mx-auto max-w-lg lg:max-w-none"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Orbit rings */}
              <motion.div
                className="absolute inset-[-8%] rounded-full border border-violet-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-[-16%] rounded-full border border-dashed border-cyan-500/15"
                animate={{ rotate: -360 }}
                transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative featured-border p-[2px]">
                <div className="relative z-10 overflow-hidden rounded-[20px]">
                  <img
                    src="/images/hero-workspace.jpg"
                    alt="Developer workspace with AI visualizations"
                    className="aspect-[4/3] w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05050a]/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-violet-500/15" />

                  {/* Floating glass chips */}
                  <motion.div
                    className="absolute bottom-4 left-4 rounded-xl glass-strong px-3 py-2 text-xs font-medium text-slate-200"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                    AI systems online
                  </motion.div>
                  <motion.div
                    className="absolute top-4 right-4 rounded-xl glass-strong px-3 py-2 font-mono text-[10px] text-cyan-300"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  >
                    spring.boot · react · k8s
                  </motion.div>
                </div>
              </div>

              {/* Soft glow under image */}
              <div
                className="absolute -inset-8 -z-10 rounded-full opacity-60 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(139,92,246,0.35) 0%, rgba(59,130,246,0.15) 40%, transparent 70%)",
                }}
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Scroll cue */}
      {ready && (
        <motion.a
          href="#about"
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{
            opacity: { delay: 1.6 },
            y: { delay: 1.6, duration: 2, repeat: Infinity },
          }}
          aria-label="Scroll to about"
        >
          <span className="tracking-widest uppercase">Scroll</span>
          <ArrowDown size={14} />
        </motion.a>
      )}
    </section>
  );
}
