import { motion } from "framer-motion";
import { Award, Medal, Rocket, Trophy } from "lucide-react";
import { certifications, achievements } from "../../data/content";
import { SectionReveal, StaggerContainer, StaggerItem } from "../ui/SectionReveal";

const achieveIcons = {
  Trophy,
  Rocket,
  Award,
};

export function Certifications() {
  return (
    <section id="certifications" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionReveal>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-amber-400 uppercase">
            Recognition
          </p>
          <h2 className="mb-12 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Certifications & <span className="gradient-text">achievements</span>
          </h2>
        </SectionReveal>

        {/* Cert badges */}
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {certifications.map((cert, i) => (
            <StaggerItem key={cert.title}>
              <motion.div
                data-magnetic
                className="group relative h-full [perspective:1000px]"
                initial={{ y: -40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  className={`glow-card glass relative h-full rounded-[20px] p-5 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-violet-500/20 bg-gradient-to-br ${cert.color}`}
                  whileHover={{ rotateY: 8, rotateX: -4 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur">
                    <Medal size={20} className={cert.accent} />
                  </div>
                  <p className={`text-xs font-semibold tracking-wide uppercase ${cert.accent}`}>
                    {cert.issuer}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-3 font-mono text-[11px] text-slate-500">{cert.date}</p>
                  <div className="pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition group-hover:opacity-100">
                    <div className="absolute inset-0 shimmer rounded-[20px]" />
                  </div>
                </motion.div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Achievements */}
        <SectionReveal delay={0.15} className="mt-14">
          <StaggerContainer className="grid gap-5 md:grid-cols-3" stagger={0.12}>
            {achievements.map((a) => {
              const Icon = achieveIcons[a.icon as keyof typeof achieveIcons] ?? Trophy;
              return (
                <StaggerItem key={a.title}>
                  <motion.div
                    data-magnetic
                    className="glow-card group glass relative overflow-hidden rounded-[20px] p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10"
                    whileHover={{ scale: 1.03 }}
                  >
                    <motion.div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-violet-500/20 text-amber-300"
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Icon size={22} />
                    </motion.div>
                    <p className="text-xs font-semibold tracking-wide text-amber-300/90 uppercase">
                      {a.detail}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-white">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{a.description}</p>

                    {/* Sparkle on hover */}
                    <div className="pointer-events-none absolute -right-2 -top-2 opacity-0 transition group-hover:opacity-100">
                      {[...Array(5)].map((_, i) => (
                        <motion.span
                          key={i}
                          className="absolute h-1 w-1 rounded-full bg-amber-300"
                          style={{ left: i * 8, top: (i % 2) * 10 }}
                          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </SectionReveal>
      </div>
    </section>
  );
}
