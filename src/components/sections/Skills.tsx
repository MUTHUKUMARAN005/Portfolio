import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2,
  Layout,
  Brain,
  Cloud,
  Database,
  Boxes,
  type LucideIcon,
} from "lucide-react";
import { skills, techStack } from "../../data/content";
import { SectionReveal, StaggerContainer, StaggerItem } from "../ui/SectionReveal";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Layout,
  Brain,
  Cloud,
  Database,
  Boxes,
};

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof skills)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = iconMap[skill.icon] ?? Code2;

  return (
    <StaggerItem>
      <motion.div
        ref={ref}
        data-magnetic
        className="glow-card group glass h-full rounded-[20px] p-6 transition-all duration-400 hover:-translate-y-2 hover:rotate-1 hover:shadow-2xl hover:shadow-violet-500/15"
        whileHover={{ scale: 1.02 }}
      >
        <motion.div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-cyan-500/20 text-violet-300"
          whileHover={{ scale: 1.15, rotate: -6 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Icon size={22} />
        </motion.div>

        <h3 className="text-lg font-semibold text-white">{skill.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{skill.description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {skill.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5">
          <div className="mb-1.5 flex justify-between text-xs text-slate-500">
            <span>Proficiency</span>
            <span className="font-mono text-violet-300">{skill.level}%</span>
          </div>
          <div className="skill-bar">
            <motion.div
              className="skill-bar-fill"
              initial={{ width: 0 }}
              animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
              transition={{ duration: 1.2, delay: 0.15 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

function TechBubbles() {
  return (
    <div className="relative mt-16 overflow-hidden rounded-[20px] glass py-8">
      <div className="marquee-track gap-4 px-4">
        {[...techStack, ...techStack].map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="tech-bubble inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:scale-105 hover:text-white"
            style={{
              boxShadow: "0 0 20px rgba(99,102,241,0.08)",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionReveal>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-cyan-400 uppercase">
            Expertise
          </p>
          <h2 className="mb-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Skills that power <span className="gradient-text">modern products</span>
          </h2>
          <p className="mb-12 max-w-xl text-slate-400">
            A full-stack toolkit spanning backend systems, polished frontends, AI pipelines, and cloud-native delivery.
          </p>
        </SectionReveal>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
          {skills.map((skill, i) => (
            <SkillCard key={skill.title} skill={skill} index={i} />
          ))}
        </StaggerContainer>

        <SectionReveal delay={0.2}>
          <TechBubbles />
        </SectionReveal>
      </div>
    </section>
  );
}
