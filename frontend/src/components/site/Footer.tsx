/**
 * Pie de página, botón flotante de WhatsApp y CTA sticky en móvil.
 * Tres exportaciones usadas en la página de inicio.
 */
import { MapPin, MessageCircle } from "lucide-react";
import { SocialLinks } from "@/components/site/SocialLinks";
import { defaultSiteMedia } from "@/data/site-media";
import {
  getWhatsAppUrlForService,
  salonContact,
  salonMapsUrl,
} from "@/data/site-contact";

/** Footer principal con logo, enlaces de navegación y redes sociales. */
export function Footer() {
  return (
    <footer className="relative bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-3 md:px-10">
        <div>
          <img
            src={defaultSiteMedia.logoLight}
            alt="Salon Rouge's — Fabiola Sánchez"
            className="h-28 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm text-ivory/70">
            Belleza, elegancia y confianza en cada detalle. Fabiola Sánchez —
            más de 18 años cuidando de ti.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            Navegación
          </p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/80">
            <li><a href="#servicios" className="hover:text-gold">Servicios</a></li>
            <li><a href="#productos" className="hover:text-gold">Productos</a></li>
            <li><a href="#nosotros" className="hover:text-gold">Sobre Nosotros</a></li>
            <li><a href="#horarios" className="hover:text-gold">Horarios</a></li>
            <li><a href="#ubicacion" className="hover:text-gold">Ubicación</a></li>
            <li><a href="#reservar" className="hover:text-gold">Agendar Cita</a></li>
            <li><a href="#admin" className="hover:text-gold">Admin Login</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Síguenos</p>
          <SocialLinks variant="footer" className="mt-5" />
          <a
            href={salonMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-start gap-2.5 text-sm leading-snug text-ivory/70 transition-colors hover:text-gold"
          >
            <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
            <span>
              {salonContact.addressShort}
              <br />
              {salonContact.addressCity}
            </span>
          </a>
          <p className="mt-4 text-sm text-ivory/70">
            Lun–Vie 11am–8pm · Sáb 11am–9pm
          </p>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-ivory/50 md:flex-row md:px-10">
          <p>© {new Date().getFullYear()} Salon Rouge's. Todos los derechos reservados.</p>
          <p className="font-script text-base text-gold">Realza tu belleza natural</p>
        </div>
      </div>
    </footer>
  );
}

/** Botón flotante de WhatsApp — visible en todas las resoluciones. */
export function WhatsappFloat() {
  return (
    <a
      href={getWhatsAppUrlForService()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-24 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-elegant transition-transform hover:scale-110 md:bottom-8 md:right-8"
    >
      <MessageCircle size={26} />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30" />
    </a>
  );
}

/** Barra fija inferior solo en móvil con CTA de agendar cita. */
export function StickyBookCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur md:hidden">
      <a
        href="#reservar"
        className="btn-glow flex w-full items-center justify-center rounded-full bg-gradient-rouge py-3 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground"
      >
        Agendar Cita
      </a>
    </div>
  );
}
