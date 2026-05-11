import { Sparkles, Star, Award, Heart, Zap, Shield } from "lucide-react";

const items = [
  { icon: Sparkles, text: "Premium Craftsmanship" },
  { icon: Star, text: "4.9★ Client Rating" },
  { icon: Award, text: "12+ Years Experience" },
  { icon: Heart, text: "500+ Happy Homes" },
  { icon: Zap, text: "On-Time Delivery" },
  { icon: Shield, text: "Verified Business" },
];

export function Marquee() {
  return (
    <div className="relative py-6 overflow-hidden border-y border-border/60 bg-[var(--gradient-soft)]">
      <div className="flex gap-12 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
        {[...items, ...items, ...items].map((it, i) => (
          <div
            key={i}
            className="flex items-center gap-3 text-sm md:text-base font-display font-semibold text-foreground/80"
          >
            <it.icon className="h-5 w-5 text-primary" />
            <span>{it.text}</span>
            <span className="text-primary/40">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
