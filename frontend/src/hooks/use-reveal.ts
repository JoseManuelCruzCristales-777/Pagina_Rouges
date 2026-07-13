/**
 * Hook de animación "reveal on scroll".
 * Observa cuándo un elemento entra al viewport y añade la clase `.is-visible`
 * para activar las transiciones CSS definidas en styles.css (reveal, reveal-left, reveal-right).
 */
import { useEffect, useRef } from "react";

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options?: IntersectionObserverInit,
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    // Fallback: si no hay IntersectionObserver (SSR o navegadores antiguos), mostrar de inmediato.
    if (!el || typeof IntersectionObserver === "undefined") {
      el?.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // Solo animar una vez
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px", ...options },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}
