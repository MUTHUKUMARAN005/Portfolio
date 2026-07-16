import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, personal } from "../data/content";
import { useScrollProgress, useActiveSection } from "../hooks/useScrollProgress";
import { MagneticButton } from "./ui/MagneticButton";

export function Navbar({ ready }: { ready: boolean }) {
  const { scrolled } = useScrollProgress();
  const active = useActiveSection(navLinks.map((l) => l.href.slice(1)));
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-500 md:px-6 ${
          scrolled ? "py-2.5" : "py-5"
        }`}
      >
        <nav
          className={`flex w-full items-center justify-between rounded-[20px] px-4 py-3 transition-all duration-500 md:px-6 ${
            scrolled
              ? "glass-strong shadow-lg shadow-black/20"
              : "bg-transparent border border-transparent"
          }`}
          style={
            scrolled
              ? { backdropFilter: "blur(28px)", WebkitBackdropFilter: "blur(28px)" }
              : { backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }
          }
          aria-label="Primary"
        >
          <a
            href="#hero"
            className="group flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <motion.span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 text-sm font-bold text-white shadow-lg shadow-violet-500/30"
              animate={{ scale: scrolled ? 0.9 : 1 }}
              whileHover={{ scale: 1.08, rotate: 3 }}
            >
              {personal.shortName}
            </motion.span>
            <span className="hidden text-sm font-semibold tracking-tight text-white sm:block">
              {personal.name}
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400"
                        style={{ boxShadow: "0 0 8px rgba(139,92,246,0.7)" }}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <MagneticButton href="#contact" variant="glow" className="!px-5 !py-2.5 text-xs">
              Let&apos;s Talk
            </MagneticButton>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl glass text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mx-4 overflow-hidden rounded-2xl glass-strong lg:hidden"
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <MagneticButton
                  href="#contact"
                  variant="primary"
                  className="w-full !px-5 !py-3 text-xs"
                  onClick={() => setOpen(false)}
                >
                  Let&apos;s Talk
                </MagneticButton>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
