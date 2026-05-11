import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { Reveal } from "./Reveal";
import home1 from "@/assets/portfolio-home-1.jpg";
import home2 from "@/assets/portfolio-home-2.jpg";
import office1 from "@/assets/portfolio-office-1.jpg";
import office2 from "@/assets/portfolio-office-2.jpg";
import ext1 from "@/assets/portfolio-exterior-1.jpg";
import ext2 from "@/assets/portfolio-exterior-2.jpg";

type Cat = "all" | "home" | "office" | "exterior";

const items = [
  { src: home1, cat: "home", title: "Skyline Penthouse Living", location: "Mira Road" },
  { src: home2, cat: "home", title: "Peach Bedroom Retreat", location: "Bhayandar West" },
  { src: office1, cat: "office", title: "Glass Workspace Studio", location: "Mira Road East" },
  { src: office2, cat: "office", title: "Executive Cabin Suite", location: "Bhayandar" },
  { src: ext1, cat: "exterior", title: "Twilight Villa Facade", location: "Bhayandar East" },
  { src: ext2, cat: "exterior", title: "Tropical Modern Home", location: "Mira Road" },
] as const;

const filters: { id: Cat; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "home", label: "Home" },
  { id: "office", label: "Office" },
  { id: "exterior", label: "Exterior" },
];

export function Portfolio() {
  const [active, setActive] = useState<Cat>("all");
  const [open, setOpen] = useState<number | null>(null);
  const filtered = items.filter((i) => active === "all" || i.cat === active);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-[var(--gradient-soft)]">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">
                Our work
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
                Spaces we're <span className="gradient-text">proud of</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActive(f.id)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    active === f.id
                      ? "text-primary-foreground"
                      : "text-foreground/70 hover:text-foreground bg-card border border-border"
                  }`}
                >
                  {active === f.id && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-[var(--gradient-primary)]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <motion.div layout className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.button
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setOpen(items.indexOf(item))}
                className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-muted text-left"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  width={1024}
                  height={1024}
                  loading={idx < 3 ? "eager" : "lazy"}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 right-4 h-10 w-10 rounded-full glass grid place-items-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  <ZoomIn className="h-4 w-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                  <span className="inline-block text-[10px] uppercase tracking-widest opacity-80">
                    {item.cat}
                  </span>
                  <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
                  <p className="text-xs opacity-80">{item.location}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] bg-foreground/80 backdrop-blur-md grid place-items-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-card"
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full glass grid place-items-center"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={items[open].src}
                alt={items[open].title}
                className="w-full h-[60vh] object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold">{items[open].title}</h3>
                <p className="text-muted-foreground">{items[open].location}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
