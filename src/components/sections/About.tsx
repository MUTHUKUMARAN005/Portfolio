import { motion } from "framer-motion";
import { about } from "../../data/content";
import { SectionReveal, StaggerContainer, StaggerItem } from "../ui/SectionReveal";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { useTilt } from "../../hooks/useMagnetic";

export function About() {
  const tilt = useTilt(8);

  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionReveal>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-violet-400 uppercase">
            About
          </p>
          <h2 className="mb-12 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Crafting intelligent systems with{" "}
            <span className="gradient-text">precision & polish</span>
          </h2>
        </SectionReveal>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <SectionReveal delay={0.1}>
            <motion.div
              ref={tilt.ref}
              style={tilt.style}
              {...tilt.handlers}
              className="group relative mx-auto max-w-md lg:mx-0"
            >
              <div className="absolute -inset-1 rounded-[24px] bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 opacity-60 blur-sm transition duration-500 group-hover:opacity-90" />
              <div className="relative overflow-hidden rounded-[20px] glass p-1">
                <img
                  src="/images/profile.jpg"
                  alt="Muthukumaran N"
                  className="aspect-[4/5] w-full rounded-[16px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-1 rounded-[16px] bg-gradient-to-t from-[#05050a]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-sm font-semibold text-white">Muthukumaran N</p>
                  <p className="text-xs text-slate-300">Software Engineer · Chennai</p>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -right-3 top-8 rounded-2xl glass-strong px-3 py-2 text-xs font-medium text-cyan-300 sm:-right-6"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                CGPA 8.22
              </motion.div>
            </motion.div>
          </SectionReveal>

          {/* Content */}
          <div>
            <StaggerContainer className="space-y-5" stagger={0.12}>
              {about.paragraphs.map((p, i) => (
                <StaggerItem key={i}>
                  <p className="text-base leading-relaxed text-slate-400 sm:text-lg">{p}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <StaggerContainer className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4" stagger={0.1}>
              {about.stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="glow-card glass rounded-[20px] p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10">
                    <div className="text-2xl font-bold gradient-text sm:text-3xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="mt-1 text-[11px] font-medium tracking-wide text-slate-500 uppercase">
                      {stat.label}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
