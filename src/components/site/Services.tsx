import { motion } from "framer-motion";
import { Home, Building2, TreePine, Hammer, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    icon: Home,
    title: "Home Interior",
    desc: "End-to-end interiors that make every room feel personal, warm and beautifully you.",
    tint: "bg-peach/40",
  },
  {
    icon: Building2,
    title: "Office Interior",
    desc: "Productive, modern workspaces designed to inspire your team and impress clients.",
    tint: "bg-sky/40",
  },
  {
    icon: TreePine,
    title: "Exterior Design",
    desc: "Stunning facades, balconies and landscapes that turn heads from the very street.",
    tint: "bg-peach/40",
  },
  {
    icon: Hammer,
    title: "Renovation",
    desc: "From a single room to whole-property revamps — clean, on-time, and on-budget.",
    tint: "bg-sky/40",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              What we do
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
              Services crafted to <span className="gradient-text">elevate every space</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              One team. One signature. From concept to handover — we take care of every detail.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <motion.a
                href="#contact"
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative block rounded-3xl bg-card/80 backdrop-blur border border-border p-6 h-full overflow-hidden tilt-card shadow-[var(--shadow-glass)] hover:shadow-[var(--shadow-glow)]"
              >
                <div className="noise-overlay rounded-3xl" />
                <div className={`relative inline-grid place-items-center h-14 w-14 rounded-2xl ${s.tint} text-foreground mb-5 transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                  <s.icon className="h-6 w-6 text-primary" />
                  <span className="absolute inset-0 rounded-2xl bg-[var(--gradient-primary)] opacity-0 group-hover:opacity-20 transition-opacity blur-md" />
                </div>
                <h3 className="relative text-xl font-bold text-foreground">{s.title}</h3>
                <p className="relative mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <div className="relative mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary translate-x-0 group-hover:translate-x-1 transition-transform">
                  Get a quote <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform" />
                </div>
                <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-[var(--gradient-primary)] opacity-0 group-hover:opacity-30 blur-3xl transition-opacity" />
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
