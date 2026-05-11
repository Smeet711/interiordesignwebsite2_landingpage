import { Sparkles, Instagram, Facebook, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-[var(--gradient-primary)] text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="font-display font-bold">Khushi Interior</div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Premium interior & exterior designers serving Mira–Bhayandar and Mumbai with love
              and craftsmanship since 2013.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold mb-4">Explore</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#reviews" className="hover:text-primary transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold mb-4">Reach us</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +91 99999 99999</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> hello@khushiinterior.com</li>
            </ul>
            <div className="mt-4 flex gap-2">
              <a href="#" className="h-9 w-9 rounded-xl bg-secondary grid place-items-center hover:bg-peach/50 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 rounded-xl bg-secondary grid place-items-center hover:bg-peach/50 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Khushi Interior & Exterior Designer · Mira–Bhayandar
        </div>
      </div>
    </footer>
  );
}
