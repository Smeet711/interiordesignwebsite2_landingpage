import { useRef, useState, useCallback } from "react";
import { Reveal } from "./Reveal";
import { GripVertical } from "lucide-react";
import beforeImg from "@/assets/before.jpg";
import afterImg from "@/assets/after.jpg";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  return (
    <section id="transform" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              The transformation
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">
              Drag to see the <span className="gradient-text">magic</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Real before & after from a recent Mira–Bhayandar home renovation.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div
            ref={ref}
            className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden select-none touch-none aspect-[16/10] shadow-[var(--shadow-glow)] cursor-ew-resize"
            onMouseDown={(e) => { dragging.current = true; update(e.clientX); }}
            onMouseMove={(e) => dragging.current && update(e.clientX)}
            onMouseUp={() => (dragging.current = false)}
            onMouseLeave={() => (dragging.current = false)}
            onTouchStart={(e) => { dragging.current = true; update(e.touches[0].clientX); }}
            onTouchMove={(e) => update(e.touches[0].clientX)}
            onTouchEnd={() => (dragging.current = false)}
          >
            <img src={afterImg} alt="After" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${pos}%` }}
            >
              <img
                src={beforeImg}
                alt="Before"
                className="absolute inset-0 h-full object-cover"
                style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }}
                loading="lazy"
              />
            </div>

            <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass-dark text-background text-xs font-semibold">
              BEFORE
            </div>
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[var(--gradient-primary)] text-primary-foreground text-xs font-semibold">
              AFTER
            </div>

            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl pointer-events-none"
              style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white shadow-xl grid place-items-center">
                <GripVertical className="h-5 w-5 text-foreground" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
