import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X, Send } from "lucide-react";

const PHONE = "+919999999999";
const WHATSAPP_BASE = "https://wa.me/919999999999";

const quick = [
  "Hi, I want interior design",
  "I'd like to request a site visit",
  "Need quote for office interior",
  "Tell me about renovation services",
];

export function FloatingActions() {
  const [open, setOpen] = useState(false);

  const sendQuick = (msg: string) => {
    window.open(`${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-[320px] rounded-3xl bg-card shadow-[var(--shadow-glow)] border border-border overflow-hidden"
          >
            <div className="bg-[var(--gradient-primary)] p-5 text-primary-foreground">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-white/20 grid place-items-center">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold">Khushi Interior</div>
                  <div className="text-xs opacity-90 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-whatsapp animate-pulse" />
                    Online · Replies in minutes
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-2">
              <p className="text-xs text-muted-foreground px-2 pb-1">
                👋 Hi! How can we help you today?
              </p>
              {quick.map((q) => (
                <button
                  key={q}
                  onClick={() => sendQuick(q)}
                  className="w-full text-left px-4 py-3 rounded-xl bg-secondary hover:bg-peach/40 transition-colors text-sm flex items-center justify-between group"
                >
                  <span>{q}</span>
                  <Send className="h-3.5 w-3.5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            <div className="p-3 border-t border-border grid grid-cols-2 gap-2">
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-3 py-2.5 text-sm font-semibold hover:bg-accent transition-colors"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <a
                href={WHATSAPP_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-3 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3">
        <motion.a
          href={`tel:${PHONE}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="h-12 w-12 rounded-full bg-card border border-border shadow-[var(--shadow-soft)] grid place-items-center text-primary"
          aria-label="Call"
        >
          <Phone className="h-5 w-5" />
        </motion.a>

        <motion.button
          onClick={() => setOpen((v) => !v)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative h-14 w-14 rounded-full bg-whatsapp shadow-[var(--shadow-glow)] grid place-items-center text-white"
          aria-label="Chat"
        >
          {!open && (
            <span className="absolute inset-0 rounded-full bg-whatsapp animate-ping opacity-30" />
          )}
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X className="h-6 w-6" />
              </motion.span>
            ) : (
              <motion.span key="m" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <MessageCircle className="h-6 w-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
