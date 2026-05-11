import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const reviews = [
  { name: "Priya Sharma", role: "Homeowner, Mira Road", text: "Khushi team transformed our 2BHK into a dream home. On time, on budget — and stunning!", rating: 5 },
  { name: "Rohan Mehta", role: "Founder, BrightDesk", text: "Our office got a complete glow up. Clients now compliment the space before the pitch!", rating: 5 },
  { name: "Anjali Iyer", role: "Bhayandar West", text: "Loved the soft pastel palette they suggested. Felt heard at every step of the design.", rating: 5 },
  { name: "Sameer Khan", role: "Builder", text: "Their exterior work elevated our entire project. Highly professional and creative team.", rating: 5 },
  { name: "Neha Patil", role: "Mira Road East", text: "Renovation done in just 5 weeks. Super clean process and beautiful end result.", rating: 5 },
  { name: "Vikram Joshi", role: "Restaurant Owner", text: "Got compliments from day one. Khushi nailed the vibe we wanted perfectly.", rating: 5 },
];

export function Testimonials() {
  const loop = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              Loved by clients
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">
              What people are <span className="gradient-text">saying</span>
            </h2>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        >
          {loop.map((r, i) => (
            <div
              key={i}
              className="w-[340px] shrink-0 rounded-3xl bg-card border border-border p-6 shadow-[var(--shadow-glass)]"
            >
              <Quote className="h-6 w-6 text-primary/40" />
              <div className="mt-3 flex">
                {[...Array(r.rating)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mt-4 text-foreground/90 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[var(--gradient-primary)] grid place-items-center text-primary-foreground font-bold">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
