/**
 * Hook para detectar si el viewport es móvil (< 768px).
 * Usado por componentes de shadcn/ui (Sidebar, etc.) para adaptar el layout.
 */
import * as React from "react";

/** Breakpoint en píxeles: coincide con la variante `md:` de Tailwind. */
const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
