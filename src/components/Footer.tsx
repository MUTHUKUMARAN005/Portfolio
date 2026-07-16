import { motion } from "framer-motion";
import { personal } from "../data/content";
import { SectionReveal } from "./ui/SectionReveal";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-8 overflow-hidden pb-10 pt-20">
      {/* Wave divider */}
      <div className="wave-divider">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="fill-[rgba(255,255,255,0.03)]"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" />
        </svg>
      </div>

      <SectionReveal>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center md:px-6">
          <a href="#hero" className="group flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition group-hover:scale-110">
              {personal.shortName}
            </span>
            <span className="text-sm font-semibold text-white">{personal.name}</span>
          </a>

          <p className="max-w-md text-sm text-slate-500">
            Software Engineer · Full Stack · AI · Cloud — building scalable intelligent products.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "GitHub", href: personal.links.github },
              { label: "LinkedIn", href: personal.links.linkedin },
              { label: "LeetCode", href: personal.links.leetcode },
              { label: "Email", href: `mailto:${personal.email}` },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                data-magnetic
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-400 transition hover:border-violet-400/40 hover:text-white hover:shadow-lg hover:shadow-violet-500/20"
                whileHover={{ y: -4, scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
              >
                {s.label}
              </motion.a>
            ))}
          </div>

          <div className="mt-4 h-px w-full max-w-xs bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <p className="text-xs text-slate-600">
            © {year} {personal.name}. Crafted with precision.
          </p>
        </div>
      </SectionReveal>
    </footer>
  );
}
