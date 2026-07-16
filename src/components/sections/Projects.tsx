import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  Sparkles,
  X,
  Layers,
  Target,
  Workflow,
} from "lucide-react";
import { projects } from "../../data/content";
import { SectionReveal, StaggerContainer, StaggerItem } from "../ui/SectionReveal";
import { MagneticButton } from "../ui/MagneticButton";
import { useTilt } from "../../hooks/useMagnetic";

type Project = (typeof projects)[number];

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="modal-backdrop fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        className="glass-strong relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[24px] sm:rounded-[24px]"
        initial={{ y: 60, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={project.image}
            alt={project.title}
            className="h-52 w-full object-cover sm:h-64"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c14] via-[#0c0c14]/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full glass text-white transition hover:bg-white/10"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            {project.badge && (
              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-medium text-violet-200">
                <Sparkles size={12} />
                {project.badge}
              </span>
            )}
            <h3 className="text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-8">
          <p className="text-slate-300 leading-relaxed">{project.longDescription}</p>

          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
              <Layers size={16} className="text-cyan-400" /> Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
              <Target size={16} className="text-violet-400" /> Features
            </h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-slate-400">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
              <Workflow size={16} className="text-blue-400" /> Architecture
            </h4>
            <p className="text-sm leading-relaxed text-slate-400">{project.architecture}</p>
          </div>

          <div>
            <h4 className="mb-2 text-sm font-semibold text-white">Challenges</h4>
            <ul className="space-y-2">
              {project.challenges.map((c) => (
                <li key={c} className="flex gap-2 text-sm text-slate-400">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <MagneticButton href={project.github} variant="primary" className="!px-5 !py-2.5 text-xs">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </MagneticButton>
            <MagneticButton href={project.live} variant="glow" className="!px-5 !py-2.5 text-xs">
              <ExternalLink size={15} />
              Live Demo
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const tilt = useTilt(6);

  if (project.featured) {
    return (
      <StaggerItem className="sm:col-span-2">
        <motion.article
          ref={tilt.ref}
          style={tilt.style}
          {...tilt.handlers}
          data-magnetic
          className="featured-border group relative cursor-pointer"
          onClick={onOpen}
          whileHover={{ scale: 1.01 }}
        >
          <div className="relative z-10 grid overflow-hidden rounded-[20px] md:grid-cols-2">
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-56 w-full object-cover transition duration-700 group-hover:scale-110 md:h-full"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0c0c14]/40 md:bg-gradient-to-l" />
              <motion.div
                className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-xl glass-strong text-lg"
                animate={{ y: [0, -6, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                🤖
              </motion.div>
            </div>
            <div className="relative flex flex-col justify-center bg-[#0c0c14] p-6 sm:p-8">
              <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-violet-500/20 px-3 py-1 text-[11px] font-semibold text-violet-200">
                <Sparkles size={12} />
                Featured · {project.badge}
              </span>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <span className="text-sm font-medium text-cyan-300 transition group-hover:underline">
                  View case study →
                </span>
              </div>
              {/* Ambient particles */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
                {[...Array(6)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="absolute h-1 w-1 rounded-full bg-violet-400"
                    style={{ left: `${20 + i * 12}%`, top: `${30 + (i % 3) * 20}%` }}
                    animate={{ opacity: [0.2, 1, 0.2], y: [0, -10, 0] }}
                    transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      </StaggerItem>
    );
  }

  return (
    <StaggerItem>
      <motion.article
        ref={tilt.ref}
        style={tilt.style}
        {...tilt.handlers}
        data-magnetic
        className="glow-card group glass flex h-full cursor-pointer flex-col overflow-hidden rounded-[20px] transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-500/15"
        onClick={onOpen}
        whileHover={{ scale: 1.02 }}
      >
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c14] via-transparent to-transparent opacity-80" />
          {project.badge && (
            <span className="absolute top-3 left-3 rounded-full glass-strong px-2.5 py-0.5 text-[10px] font-medium text-slate-200">
              {project.badge}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400 line-clamp-3">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3 text-xs font-medium text-violet-300">
            <span className="transition group-hover:text-cyan-300">Explore →</span>
          </div>
        </div>
      </motion.article>
    </StaggerItem>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionReveal>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-violet-400 uppercase">
            Portfolio
          </p>
          <h2 className="mb-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Selected <span className="gradient-text">projects</span>
          </h2>
          <p className="mb-12 max-w-xl text-slate-400">
            Production-minded builds spanning AI agents, full-stack platforms, and intelligent systems.
          </p>
        </SectionReveal>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2" stagger={0.12}>
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setActive(p)} />
          ))}
        </StaggerContainer>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
