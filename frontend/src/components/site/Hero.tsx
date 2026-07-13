/**
 * Sección Hero — primera impresión a pantalla completa.
 * Carrusel de imágenes de fondo con fade y CTAs principales.
 */
import { SocialLinks } from "@/components/site/SocialLinks";
import { HeroCarousel } from "@/components/site/HeroCarousel";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <HeroCarousel />

      <div className="mx-auto w-full max-w-6xl px-6 pt-32 pb-24 md:px-10">
        <div className="max-w-3xl">
          <p
            className="divider-gold animate-fade-in-slow"
            style={{ animationDelay: "0.1s" }}
          >
            Estética de Alta Gama
          </p>

          <h1
            className="mt-6 font-display text-5xl font-light leading-[1.05] text-ivory sm:text-6xl md:text-7xl lg:text-[5.5rem] animate-fade-up"
            style={{ animationDelay: "0.25s" }}
          >
            Realza tu{" "}
            <span className="font-script text-gold text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] leading-none">
              belleza
            </span>{" "}
            natural en Salon Rouge's
          </h1>

          <p
            className="mt-8 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg animate-fade-up"
            style={{ animationDelay: "0.55s" }}
          >
            Color, cortes, uñas y cuidado personal en un espacio
            impecable. Más de 18 años de experiencia al servicio de tu
            confianza.
          </p>

          {/* Botones de acción: reserva (primario) y explorar servicios (secundario) */}
          <div
            className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: "0.8s" }}
          >
            <a
              href="#reservar"
              className="btn-glow inline-flex items-center justify-center rounded-full bg-gradient-rouge px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground shadow-elegant"
            >
              Reserva tu Cita
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-full border border-ivory/40 px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-ivory transition-all hover:border-gold hover:text-gold"
            >
              Ver Servicios
            </a>
          </div>

          <div
            className="mt-12 animate-fade-up"
            style={{ animationDelay: "0.95s" }}
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Síguenos
            </p>
            <SocialLinks variant="hero" />
          </div>
        </div>
      </div>

      {/* Indicador visual de scroll hacia abajo */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
        <div className="flex flex-col items-center gap-2 text-ivory/70 animate-float-soft">
          <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
          <div className="h-10 w-px bg-gradient-to-b from-ivory/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
