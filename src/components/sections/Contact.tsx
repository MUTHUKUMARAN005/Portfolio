import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { personal } from "../../data/content";
import { SectionReveal } from "../ui/SectionReveal";
import { MagneticButton } from "../ui/MagneticButton";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3500);
    }, 1400);
  };

  return (
    <section id="contact" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <SectionReveal>
          <p className="mb-3 text-sm font-medium tracking-[0.2em] text-cyan-400 uppercase">
            Contact
          </p>
          <h2 className="mb-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Let&apos;s build something <span className="gradient-text">remarkable</span>
          </h2>
          <p className="mb-12 max-w-xl text-slate-400">
            Open to internships, full-time roles, and collaborations in full-stack, AI, and cloud.
          </p>
        </SectionReveal>

        <div className="grid gap-8 lg:grid-cols-5">
          <SectionReveal delay={0.1} className="lg:col-span-2">
            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
                { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
                { icon: MapPin, label: "Location", value: personal.location, href: undefined },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  data-magnetic
                  className={`glow-card glass flex items-center gap-4 rounded-[20px] p-4 transition hover:-translate-y-0.5 ${
                    item.href ? "cursor-pointer" : "cursor-default"
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <item.icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-white">{item.value}</p>
                  </div>
                </motion.a>
              ))}

              <div className="pt-4">
                <p className="mb-3 text-xs font-medium tracking-wide text-slate-500 uppercase">
                  Social
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "GitHub", href: personal.links.github },
                    { label: "LinkedIn", href: personal.links.linkedin },
                    { label: "LeetCode", href: personal.links.leetcode },
                  ].map((s) => (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      data-magnetic
                      className="rounded-full glass px-4 py-2 text-xs font-medium text-slate-300 transition hover:text-white hover:shadow-lg hover:shadow-violet-500/20"
                      whileHover={{ y: -3, scale: 1.05 }}
                    >
                      {s.label}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              className="glass relative overflow-hidden rounded-[20px] p-6 sm:p-8"
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="form-field sm:col-span-1">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder=" "
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                  <label htmlFor="name">Your name</label>
                </div>
                <div className="form-field sm:col-span-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder=" "
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                  <label htmlFor="email">Email address</label>
                </div>
                <div className="form-field sm:col-span-2">
                  <textarea
                    id="message"
                    name="message"
                    placeholder=" "
                    required
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  />
                  <label htmlFor="message">Your message</label>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <MagneticButton type="submit" variant="primary" className="min-w-[160px]">
                  <AnimatePresence mode="wait">
                    {status === "idle" && (
                      <motion.span
                        key="idle"
                        className="flex items-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        Send Message <Send size={15} />
                      </motion.span>
                    )}
                    {status === "loading" && (
                      <motion.span
                        key="loading"
                        className="flex items-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        Sending <Loader2 size={15} className="animate-spin" />
                      </motion.span>
                    )}
                    {status === "success" && (
                      <motion.span
                        key="success"
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        Sent <CheckCircle2 size={15} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </MagneticButton>

                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      className="flex items-center gap-2 text-sm text-emerald-300"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.span
                        animate={{ x: [0, 40, 80], y: [0, -20, -10], opacity: [1, 1, 0], rotate: [0, 20, 45] }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      >
                        ✈️
                      </motion.span>
                      Message delivered!
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
