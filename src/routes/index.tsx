import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Schedule } from "@/components/site/Schedule";
import { Reviews } from "@/components/site/Reviews";
import { Gallery } from "@/components/site/Gallery";
import { Location } from "@/components/site/Location";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "All Fit Ranelagh — Gimnasio premium en Berazategui" },
      {
        name: "description",
        content:
          "Entrená en All Fit Ranelagh, el gimnasio más moderno de Berazategui. Musculación, cardio, clases grupales y entrenamiento personalizado. Av. Eva Perón 4127.",
      },
      { property: "og:title", content: "All Fit Ranelagh — Gimnasio premium" },
      {
        property: "og:description",
        content:
          "Equipamiento premium, entrenadores profesionales y horarios amplios en el corazón de Ranelagh.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Schedule />
        <Reviews />
        <Gallery />
        <Location />
        <CTA />
      </main>
      <Footer />

      <a
        href="https://wa.me/5491100000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow hover:scale-110 transition animate-pulse-glow"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
