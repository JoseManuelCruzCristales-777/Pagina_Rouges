/**
 * Medios del sitio web (imágenes y logos).
 *
 * ESTADO ACTUAL
 * Valores estáticos en src/assets/ — sirven como placeholders de desarrollo.
 *
 * PRÓXIMA ACTUALIZACIÓN (base de datos)
 * El administrador podrá subir y cambiar imágenes desde un panel.
 * Plan previsto:
 *   - Tabla `site_media` o `site_settings` en Supabase con claves (hero, about, logos…)
 *   - Archivos en Supabase Storage; cada fila guarda la URL pública
 *   - Galería en tabla `gallery` (id, image_url, alt, tag, sort_order, span)
 *
 * Los componentes solo reciben strings (URL). Al migrar, reemplazar
 * `defaultSiteMedia` / `defaultGalleryItems` por un fetch (React Query)
 * sin tocar Hero, Gallery, Navbar, etc.
 */
import heroImg from "@/assets/hero-salon.png";
import aboutImg from "@/assets/fabiola.png";
import logoDark from "@/assets/logo-dark.png";
import logoPrincipal from "@/assets/logo-principal.png";
import g1Img from "@/assets/gallery/g1-balayage-ondas.png";
import g2Img from "@/assets/gallery/g2-color-rojo.png";
import g3Img from "@/assets/gallery/g3-gris-ceniza.png";
import g4Img from "@/assets/gallery/g4-rubio-ceniza.png";
import g5Img from "@/assets/gallery/g5-bob-plata.png";
import g6Img from "@/assets/gallery/g6-balayage-rubio.png";

/** Claves de imágenes editables del sitio (mapearán 1:1 con la BD). */
export type SiteMediaKey = "hero" | "about" | "logoLight" | "logoDark";

/** Imágenes globales del layout y secciones principales. */
export type SiteMedia = Record<SiteMediaKey, string>;

/** Una foto de la galería — mismo shape que tendrá la fila en Supabase. */
export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  tag: string;
  span?: string;
};

/** Placeholders locales — sustituir por `fetchSiteMedia()` cuando exista el backend. */
export const defaultSiteMedia: SiteMedia = {
  hero: heroImg,
  about: aboutImg,
  logoLight: logoPrincipal,
  logoDark: logoDark,
};

/** Galería estática — sustituir por `fetchGalleryItems()` cuando exista el CRUD. */
export const defaultGalleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: g1Img,
    alt: "Balayage ceniza con ondas largas y voluminosas",
    tag: "Balayage · Ondas",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "g2",
    src: g2Img,
    alt: "Color rojo cobrizo con trenza cascada",
    tag: "Color Rojo · Peinado",
  },
  {
    id: "g3",
    src: g3Img,
    alt: "Rubio ceniza plata con puntas curvadas hacia afuera",
    tag: "Gris Ceniza",
  },
  {
    id: "g4",
    src: g4Img,
    alt: "Balayage rubio ceniza en cabello medio con ondas suaves",
    tag: "Rubio Ceniza",
    span: "md:row-span-2",
  },
  {
    id: "g5",
    src: g5Img,
    alt: "Bob corto ondulado en tono rubio ceniza",
    tag: "Bob · Plata",
  },
  {
    id: "g6",
    src: g6Img,
    alt: "Balayage rubio miel con ondas largas",
    tag: "Balayage Rubio",
  },
];
