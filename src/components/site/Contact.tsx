import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { CheckCircle2, MapPin, Phone, Mail, ArrowRight, Loader2 } from "lucide-react";
import { Reveal } from "./Reveal";

const PHONE = "+919999999999";
const WHATSAPP_BASE = "https://wa.me/919999999999";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  requirement: z.string().trim().min(5, "Tell us a bit more").max(500),
});

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", requirement: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("loading");
    await new Promise((r) => setTimeout(r, 900));
    setState("done");
    const msg = `Hi! I'm ${parsed.data.name} (${parsed.data.phone}). ${parsed.data.requirement}`;
    setTimeout(() => {
      window.open(`${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`, "_blank");
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[var(--gradient-soft)]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <Reveal>
            <div className="rounded-3xl bg-card p-8 md:p-10 border border-border shadow-[var(--shadow-glass)] h-full">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">
                Get in touch
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold">
                Get a <span className="gradient-text">free consultation</span>
              </h2>
              <p className="mt-3 text-muted-foreground">
                Tell us about your space — we'll reply within 1 hour.
              </p>

              <form onSubmit={submit} className="mt-8 space-y-5">
                <Field label="Your Name" error={errors.name}>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-input/40 border border-border focus:border-primary focus:bg-card outline-none transition-all"
                  />
                </Field>
                <Field label="Phone Number" error={errors.phone}>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98xxxxxxxx"
                    className="w-full px-4 py-3 rounded-xl bg-input/40 border border-border focus:border-primary focus:bg-card outline-none transition-all"
                  />
                </Field>
                <Field label="Your Requirement" error={errors.requirement}>
                  <textarea
                    value={form.requirement}
                    onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                    rows={4}
                    placeholder="2BHK home interior, ~800 sqft..."
                    className="w-full px-4 py-3 rounded-xl bg-input/40 border border-border focus:border-primary focus:bg-card outline-none transition-all resize-none"
                  />
                </Field>

                <motion.button
                  type="submit"
                  disabled={state !== "idle"}
                  whileTap={{ scale: 0.98 }}
                  className="btn-glow w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--gradient-primary)] px-6 py-4 font-semibold text-primary-foreground shadow-[var(--shadow-soft)] disabled:opacity-80"
                >
                  {state === "idle" && (<>Get Free Consultation <ArrowRight className="h-4 w-4" /></>)}
                  {state === "loading" && (<><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>)}
                  {state === "done" && (<><CheckCircle2 className="h-4 w-4" /> Sent! Opening WhatsApp...</>)}
                </motion.button>

                <AnimatePresence>
                  {state === "done" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl bg-whatsapp/10 border border-whatsapp/30 p-4 text-sm text-foreground"
                    >
                      ✅ Thanks! Redirecting you to WhatsApp to continue the conversation.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6 h-full">
              <div className="rounded-3xl overflow-hidden shadow-[var(--shadow-glass)] border border-border bg-card flex-1">
                <iframe
                  src="https://www.google.com/maps?q=Khushi+Interior+%26+Exterior+Designer+Mira+Bhayandar&output=embed"
                  className="w-full h-[350px] border-0"
                  loading="lazy"
                  title="Khushi Interior location"
                />
                <div className="p-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold">Khushi Interior & Exterior Designer</div>
                      <div className="text-sm text-muted-foreground">Mira–Bhayandar, Mumbai, Maharashtra</div>
                    </div>
                  </div>
                  <a
                    href="https://www.google.com/maps?q=Khushi+Interior+%26+Exterior+Designer+Mira+Bhayandar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-sm font-semibold hover:bg-accent transition-colors"
                  >
                    Open in Maps <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <a href={`tel:${PHONE}`} className="card-lift rounded-2xl bg-card border border-border p-5 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-peach/50 grid place-items-center">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Call us</div>
                    <div className="font-semibold text-sm">{PHONE}</div>
                  </div>
                </a>
                <a href="mailto:hello@khushiinterior.com" className="card-lift rounded-2xl bg-card border border-border p-5 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-sky/50 grid place-items-center">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Email</div>
                    <div className="font-semibold text-sm">hello@khushi.com</div>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2 text-foreground/80">{label}</label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-xs text-destructive"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
