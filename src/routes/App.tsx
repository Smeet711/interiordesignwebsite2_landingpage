import { SpotlightCursor } from '@/components/site/SpotlightCursor'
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

const App = () => {
  return (
    <>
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
    
    </>
  )
}

export default App