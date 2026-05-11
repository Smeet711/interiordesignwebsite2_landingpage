import { motion } from "framer-motion";
import { ShieldCheck, Clock, BadgeIndianRupee, MessageCircle, ArrowRight, Star } from "lucide-react";
import heroImg from "@/assets/hero-living.jpg";

const WHATSAPP = "https://wa.me/919999999999?text=Hi%2C%20I%20want%20interior%20design%20consultation";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Layered aurora background */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[var(--gradient-hero)]" />
      <div aria-hidden className="absolute inset-0 -z-10 mesh-bg opacity-80" />
      <div aria-hidden className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-3xl aurora-anim -z-10" />
      <div aria-hidden className="absolute top-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-violet/40 blur-3xl aurora-anim -z-10" style={{ animationDelay: "5s" }} />
      <div aria-hidden className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-sky/50 blur-3xl aurora-anim -z-10" style={{ animationDelay: "10s" }} />
      <div aria-hidden className="noise-overlay -z-10" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium text-foreground/80 mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-whatsapp animate-pulse" />
              Now serving Mira–Bhayandar & Mumbai
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-foreground">
              Design Your{" "}
              <span className="shimmer-text">Dream Space</span>
              <br />
              with Experts
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Premium Interior & Exterior Designers in Mira–Bhayandar. From cozy homes to
              stunning offices — we craft spaces that feel like you.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="btn-glow inline-flex items-center gap-2 rounded-2xl bg-[var(--gradient-primary)] px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-[var(--shadow-soft)]"
              >
                Get Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl glass px-6 py-3.5 text-base font-semibold text-foreground hover:bg-white transition-all"
              >
                <MessageCircle className="h-4 w-4 text-whatsapp" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-4 text-sm">
              {[
                { icon: ShieldCheck, label: "Verified Business" },
                { icon: Clock, label: "On-Time Delivery" },
                { icon: BadgeIndianRupee, label: "Affordable Pricing" },
              ].map((b, i) => (
                <motion.div
                  key={b.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="inline-flex items-center gap-2 rounded-full bg-card/70 backdrop-blur px-3 py-1.5 border border-border"
                >
                  <b.icon className="h-4 w-4 text-primary" />
                  <span className="font-medium">{b.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-glow)]">
              <img
                src={heroImg}
                alt="Modern interior design Mira Bhayandar"
                width={1280}
                height={1280}
                className="w-full h-[480px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
            </div>

            {/* Floating cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-4 top-10 glass rounded-2xl p-4 shadow-[var(--shadow-glass)] float-anim"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-sm font-bold">4.9</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">500+ Happy Clients</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute -right-2 bottom-12 glass rounded-2xl p-4 shadow-[var(--shadow-glass)] float-anim"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="text-2xl font-display font-bold gradient-text">12+ Yrs</div>
              <p className="text-xs text-muted-foreground">Design Experience</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
