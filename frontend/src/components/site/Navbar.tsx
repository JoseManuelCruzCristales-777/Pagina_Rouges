/**
 * Barra de navegación fija (sticky).
 * Cambia de transparente a opaca al hacer scroll; incluye menú hamburguesa en móvil.
 *
 * El menú móvil usa overlay SÓLIDO a pantalla completa (sin transparencia)
 * para evitar que el contenido de la página se mezcle con los enlaces en iOS/Safari.
 */
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { defaultSiteMedia } from "@/data/site-media";
import { cn } from "@/lib/utils";

/** Enlaces de ancla a las secciones de la landing (scroll suave vía CSS). */
const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#productos", label: "Productos" },
  { href: "#nosotros", label: "Sobre Nosotros" },
  { href: "#horarios", label: "Horarios" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea scroll del body con el menú abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Cierra el menú al cambiar a desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const solidHeader = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solidHeader ? "bg-ivory shadow-soft" : "bg-transparent",
      )}
    >
      <nav className="relative z-[70] mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="relative inline-flex h-20 shrink-0 items-center md:h-24"
        >
          <img
            src={defaultSiteMedia.logoLight}
            alt=""
            aria-hidden
            className="invisible h-full w-auto"
          />
          <img
            src={defaultSiteMedia.logoLight}
            alt="Salon Rouge's — Fabiola Sánchez"
            className={cn(
              "absolute inset-y-0 left-0 h-full w-auto transition-opacity duration-500",
              solidHeader
                ? "pointer-events-none opacity-0"
                : "opacity-100 brightness-110 drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)]",
            )}
          />
          <img
            src={defaultSiteMedia.logoDark}
            alt=""
            aria-hidden
            className={cn(
              "absolute inset-y-0 left-0 h-full w-auto transition-opacity duration-500",
              solidHeader ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "text-sm tracking-wide transition-colors",
                  solidHeader
                    ? "text-foreground hover:text-rouge"
                    : "text-ivory/90 hover:text-gold",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#admin"
            className={cn(
              "text-xs uppercase tracking-[0.25em] transition-colors",
              solidHeader
                ? "text-muted-foreground hover:text-rouge"
                : "text-ivory/70 hover:text-gold",
            )}
          >
            Admin
          </a>
          <a
            href="#reservar"
            className="btn-glow rounded-full bg-gradient-rouge px-6 py-2.5 text-sm font-medium text-primary-foreground"
          >
            Agendar Cita
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          className={cn(
            "relative z-[70] inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors md:hidden",
            solidHeader
              ? "bg-foreground/5 text-foreground"
              : "bg-white/10 text-ivory",
          )}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Overlay móvil: fondo 100% opaco, cubre toda la pantalla */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-ivory transition-[opacity,visibility] duration-300 md:hidden",
          open
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col items-center justify-start overflow-y-auto px-6 pb-28 pt-32">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
              className={cn(
                "w-full border-b border-border/70 py-5 text-center font-display text-2xl text-foreground transition-all duration-300",
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reservar"
            onClick={() => setOpen(false)}
            className="btn-glow mt-10 inline-flex items-center justify-center rounded-full bg-gradient-rouge px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground"
          >
            Agendar Cita
          </a>
          <a
            href="#admin"
            onClick={() => setOpen(false)}
            className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground"
          >
            Admin Login
          </a>
        </div>
      </div>
    </header>
  );
}
