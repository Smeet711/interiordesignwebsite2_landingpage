import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Services } from "@/components/site/Services";
import { Counters } from "@/components/site/Counters";
import { Portfolio } from "@/components/site/Portfolio";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { SpotlightCursor } from "@/components/site/SpotlightCursor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Khushi Interior & Exterior Designer | Mira–Bhayandar" },
      {
        name: "description",
        content:
          "Award-winning interior & exterior designers in Mira–Bhayandar. Home, office, exterior & renovation. Free consultation.",
      },
      { property: "og:title", content: "Khushi Interior & Exterior Designer | Mira–Bhayandar" },
      {
        property: "og:description",
        content:
          "Premium interior & exterior design in Mira–Bhayandar. 500+ projects delivered. Get a free quote today.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
      <SpotlightCursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Counters />
        <Portfolio />
        <BeforeAfter />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
