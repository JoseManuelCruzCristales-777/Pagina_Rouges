/**
 * Página de inicio (/) — landing de una sola página con secciones ancladas.
 * Compone todas las secciones del sitio: hero, servicios, galería, contacto, etc.
 */
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { Products } from "@/components/site/Products";
import { ScheduleContact } from "@/components/site/ScheduleContact";
import { Footer, WhatsappFloat, StickyBookCta } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Salon Rouge's — Estética & Belleza" },
      {
        name: "description",
        content:
          "Salon Rouge's: color, cortes, uñas y depilaciones con más de 18 años de experiencia. Atención cálida y los más altos estándares de higiene.",
      },
      { property: "og:title", content: "Salon Rouge's — Estética & Belleza" },
      {
        property: "og:description",
        content:
          "Realza tu belleza natural en Salon Rouge's. Especialistas en color, cortes y cuidado capilar.",
      },
    ],
  }),
  component: HomePage,
});

/** Orquestador de la landing: cada componente es una sección con id para navegación por anclas. */
function HomePage() {
  return (
    <main className="relative bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Products />
      <Gallery />
      <ScheduleContact />
      <Footer />
      <WhatsappFloat />
      <StickyBookCta />
    </main>
  );
}
