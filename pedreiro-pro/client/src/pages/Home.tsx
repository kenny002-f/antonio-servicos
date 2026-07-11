/**
 * Home Page — Antônio Serviços
 * Design: "Confiça & Solidez"
 * Assembles: Header, Hero, Services, About, Benefits, Collection, Contact, Footer
 */
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Benefits from "@/components/Benefits";
import Collection from "@/components/Collection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Benefits />
        <Collection />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
