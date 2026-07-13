/**
 * Barra de navegación fija (sticky).
 * Cambia de transparente a opaca al hacer scroll; incluye menú hamburguesa en móvil.
 */
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { defaultSiteMedia } from "@/data/site-media";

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

  // Detecta scroll para aplicar fondo blur y ajustar colores del nav.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del body cuando el menú móvil está abierto.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="relative inline-flex h-20 shrink-0 items-center md:h-24">
          <img
            src={defaultSiteMedia.logoLight}
            alt=""
            aria-hidden
            className="invisible h-full w-auto"
          />
          <img
            src={defaultSiteMedia.logoLight}
            alt="Salon Rouge's — Fabiola Sánchez"
            className={`absolute inset-y-0 left-0 h-full w-auto transition-opacity duration-500 ${
              scrolled
                ? "pointer-events-none opacity-0"
                : "opacity-100 brightness-110 drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)]"
            }`}
          />
          <img
            src={defaultSiteMedia.logoDark}
            alt=""
            aria-hidden
            className={`absolute inset-y-0 left-0 h-full w-auto transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        </a>

        {/* Navegación desktop */}
        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm tracking-wide transition-colors ${
                  scrolled
                    ? "text-foreground hover:text-rouge"
                    : "text-ivory/90 hover:text-gold"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#admin"
            className={`text-xs uppercase tracking-[0.25em] transition-colors ${
              scrolled
                ? "text-muted-foreground hover:text-rouge"
                : "text-ivory/70 hover:text-gold"
            }`}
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

        {/* Toggle menú móvil */}
        <button
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
            scrolled || open
              ? "bg-foreground/5 text-foreground"
              : "bg-white/10 text-ivory"
          }`}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Panel desplegable del menú móvil (overlay a pantalla completa) */}
      <div
        className={`fixed inset-0 top-28 z-40 origin-top bg-background/98 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open
            ? "pointer-events-auto opacity-100 scale-y-100"
            : "pointer-events-none opacity-0 scale-y-95"
        }`}
      >
        <div className="flex h-full flex-col items-center justify-start gap-1 px-6 pt-10">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${i * 70}ms` }}
              className={`w-full border-b border-border py-5 text-center font-display text-2xl text-foreground transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              {l.label}
            </a>
          ))}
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
