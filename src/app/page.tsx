import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import FearLevels from "@/components/FearLevels";
import Testimonials from "@/components/Testimonials";
import Map from "@/components/Map";
import FAQ from "@/components/FAQ";
import Tickets from "@/components/Tickets";
import Safety from "@/components/Safety";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <FearLevels />
      <Testimonials />
      <Map />
      <FAQ />
      <Tickets />
      <Safety />
      <Contact />
      <Footer />
    </main>
  );
}
