/**
 * Carrusel de imágenes del Hero — fade suave, flechas y puntos indicadores.
 * Implementación ligera con React + Tailwind (sin librerías externas de carrusel).
 */
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import portada2 from "@/assets/portada2.png";
import portada3 from "@/assets/portada3.jpeg";
import heroImg from "@/assets/hero-salon.png";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    id: "portada-2",
    src: portada2,
    alt: "Interior del salón Salon Rouge's — ambiente elegante y acogedor",
  },
  {
    id: "portada-3",
    src: portada3,
    alt: "Trabajo de color y peinado profesional en Salon Rouge's",
  },
  {
    id: "hero",
    src: heroImg,
    alt: "Salon Rouge's — estética y belleza de alta gama",
  },
] as const;

const AUTOPLAY_MS = 6000;

type HeroCarouselProps = {
  className?: string;
};

export function HeroCarousel({ className }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + SLIDES.length) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  return (
    <div
      className={cn("absolute inset-0 -z-10", className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Slides con transición fade */}
      <div className="absolute inset-0" aria-live="polite" aria-atomic="true">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)]",
              index === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0",
            )}
            aria-hidden={index !== activeIndex}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="h-full w-full object-cover"
              fetchPriority={index === 0 ? "high" : "low"}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* Overlay de marca — coherente con el gradiente original del Hero */}
      <div
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-charcoal/40 via-charcoal/30 to-charcoal/85"
        aria-hidden
      />

      {/* Flechas laterales */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Imagen anterior"
        className="absolute left-3 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 bg-charcoal/35 text-ivory backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-gold/60 hover:bg-charcoal/55 hover:text-gold sm:left-5 sm:h-11 sm:w-11 md:left-8"
      >
        <ChevronLeft size={20} strokeWidth={1.5} />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Imagen siguiente"
        className="absolute right-3 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 bg-charcoal/35 text-ivory backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-gold/60 hover:bg-charcoal/55 hover:text-gold sm:right-5 sm:h-11 sm:w-11 md:right-8"
      >
        <ChevronRight size={20} strokeWidth={1.5} />
      </button>

      {/* Indicadores de puntos */}
      <div className="absolute inset-x-0 bottom-24 z-30 flex justify-center gap-2 sm:bottom-28 md:bottom-32">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Ir a imagen ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            className={cn(
              "rounded-full transition-all duration-300",
              index === activeIndex
                ? "h-2 w-8 bg-gold shadow-gold-glow"
                : "h-2 w-2 bg-ivory/45 hover:scale-125 hover:bg-ivory/75",
            )}
          />
        ))}
      </div>
    </div>
  );
}
