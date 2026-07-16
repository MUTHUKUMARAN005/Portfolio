import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { experience, education } from "../../data/content";
import { SectionReveal, StaggerContainer, StaggerItem } from "../ui/SectionReveal";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 40%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section id="experience" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionReveal>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-blue-400 uppercase">
            Journey
          </p>
          <h2 className="mb-12 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Experience & <span className="gradient-text">education</span>
          </h2>
        </SectionReveal>

        <div ref={containerRef} className="relative">
          {/* Timeline line */}
          <div className="absolute top-0 bottom-0 left-4 w-px bg-white/10 md:left-1/2 md:-translate-x-px" />
          <motion.div
            className="timeline-line absolute top-0 left-4 w-px origin-top md:left-1/2 md:-translate-x-px"
            style={{ scaleY, height: "100%" }}
          />

          <StaggerContainer className="space-y-10" stagger={0.15}>
            {experience.map((job, i) => {
              const left = i % 2 === 0;
              return (
                <StaggerItem key={job.company + job.role}>
                  <div
                    className={`relative flex flex-col md:flex-row ${
                      left ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Dot */}
                    <div className="absolute left-4 z-10 flex -translate-x-1/2 items-center justify-center md:left-1/2">
                      <motion.span
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/40 bg-[#0c0c14] text-violet-300"
                        animate={{
                          boxShadow: [
                            "0 0 0 0 rgba(139,92,246,0.4)",
                            "0 0 0 10px rgba(139,92,246,0)",
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Briefcase size={14} />
                      </motion.span>
                    </div>

                    <div className={`ml-12 w-auto md:ml-0 md:w-1/2 ${left ? "md:pr-12" : "md:pl-12"}`}>
                      <motion.article
                        data-magnetic
                        className="glow-card glass rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                            {job.type}
                          </span>
                          <span className="text-xs text-slate-500">{job.period}</span>
                        </div>
                        <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-cyan-300/90">
                          {job.company}
                          <span className="text-slate-600">·</span>
                          <MapPin size={12} className="text-slate-500" />
                          <span className="text-slate-500">{job.location}</span>
                        </p>
                        <ul className="mt-4 space-y-2">
                          {job.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-2 text-sm leading-relaxed text-slate-400"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                              {point}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {job.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.article>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Education */}
        <SectionReveal delay={0.15} className="mt-16">
          <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-white">
            <GraduationCap size={20} className="text-violet-400" />
            Education
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((ed) => (
              <motion.div
                key={ed.school}
                data-magnetic
                className="glow-card glass rounded-[20px] p-6 transition hover:-translate-y-1"
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
                  {ed.period}
                </p>
                <h4 className="mt-2 text-base font-semibold text-white">{ed.degree}</h4>
                <p className="mt-1 text-sm text-slate-400">{ed.school}</p>
                <p className="mt-3 text-sm font-medium gradient-text">{ed.detail}</p>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
