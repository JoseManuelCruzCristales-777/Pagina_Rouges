/**
 * Galería de trabajos reales del salón.
 * Grid interactivo con overlay al hover y lightbox a pantalla completa.
 * Consume `defaultGalleryItems` — en el futuro vendrá de Supabase.
 */
import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Expand, X } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { defaultGalleryItems, type GalleryItem } from "@/data/site-media";
import { cn } from "@/lib/utils";

type GalleryCardProps = {
  item: GalleryItem;
  index: number;
  onOpen: (item: GalleryItem) => void;
};

/** Celda de la galería con overlay al hover y botón para abrir lightbox. */
function GalleryCard({ item, index, onOpen }: GalleryCardProps) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 70}ms` }}
      className={cn(
        "reveal group relative min-h-[18rem] overflow-hidden rounded-[1.5rem] bg-card shadow-soft",
        item.span,
      )}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
      />

      {/* Etiqueta siempre visible en la esquina inferior */}
      <span className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-full bg-ivory/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal backdrop-blur transition-opacity duration-300 group-hover:opacity-0 max-md:opacity-100">
        {item.tag}
      </span>

      {/* Overlay oculto por defecto — visible al hover (o suave en touch) */}
      <div
        className={cn(
          "absolute inset-0 z-20 flex items-center justify-center",
          "bg-charcoal/0 opacity-0 backdrop-blur-0",
          "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:bg-charcoal/55 group-hover:opacity-100 group-hover:backdrop-blur-[2px]",
          "max-md:bg-charcoal/35 max-md:opacity-100",
        )}
      >
        <button
          type="button"
          onClick={() => onOpen(item)}
          aria-label={`Ver imagen completa: ${item.alt}`}
          className={cn(
            "inline-flex h-14 w-14 items-center justify-center rounded-full",
            "border border-ivory/40 bg-ivory/15 text-ivory backdrop-blur-md",
            "translate-y-3 scale-90 opacity-0 shadow-elegant",
            "transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100",
            "hover:scale-110 hover:border-gold hover:bg-gold/20 hover:text-gold hover:shadow-gold-glow",
            "focus-visible:translate-y-0 focus-visible:scale-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal/50",
            "max-md:translate-y-0 max-md:scale-100 max-md:opacity-100",
          )}
        >
          <Expand size={22} strokeWidth={1.5} />
        </button>
      </div>

      {/* Clic en toda la tarjeta (útil en móvil) */}
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Abrir ${item.tag} en pantalla completa`}
        className="absolute inset-0 z-[15] cursor-pointer md:group-hover:pointer-events-none"
      />
    </div>
  );
}

/** Lightbox a pantalla completa con imagen en alta resolución. */
function GalleryLightbox({
  item,
  open,
  onClose,
}: {
  item: GalleryItem | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!item) return null;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-sm",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0",
          )}
        />
        <DialogPrimitive.Content
          className={cn(
            "fixed inset-0 z-50 flex flex-col items-center justify-center p-4 outline-none sm:p-6 md:p-10",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0",
            "data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95",
          )}
        >
          <DialogPrimitive.Title className="sr-only">{item.alt}</DialogPrimitive.Title>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar galería"
            className={cn(
              "absolute right-4 top-4 z-[60] inline-flex h-11 w-11 items-center justify-center rounded-full",
              "border border-ivory/30 bg-charcoal/60 text-ivory backdrop-blur-md",
              "transition-all duration-300 hover:scale-110 hover:border-gold hover:bg-charcoal/80 hover:text-gold",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal",
              "sm:right-6 sm:top-6",
            )}
          >
            <X size={22} strokeWidth={1.5} />
          </button>

          <figure className="flex max-h-[85dvh] w-full max-w-6xl flex-col items-center justify-center">
            <img
              src={item.src}
              alt={item.alt}
              className="max-h-[78dvh] w-auto max-w-full rounded-2xl object-contain shadow-elegant"
            />
            <figcaption className="mt-5 text-center">
              <span className="inline-flex rounded-full border border-gold/40 bg-charcoal/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold backdrop-blur-sm">
                {item.tag}
              </span>
              <p className="mx-auto mt-3 max-w-lg text-sm text-ivory/75">{item.alt}</p>
            </figcaption>
          </figure>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function Gallery() {
  const headRef = useReveal<HTMLDivElement>();
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  return (
    <section id="galeria" className="relative bg-background pt-10 pb-24 md:pt-14 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div ref={headRef} className="reveal mx-auto max-w-2xl text-center">
          <p className="divider-gold">Galería</p>
          <h2 className="mt-5 font-display text-4xl font-light leading-tight text-foreground md:text-5xl">
            Resultados reales,{" "}
            <span className="italic text-rouge">brillo auténtico</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Una muestra del trabajo realizado en nuestro salón. Cada técnica
            adaptada al rostro, estilo y personalidad de quien lo lleva.
          </p>
        </div>

        <div className="mt-16 grid auto-rows-[18rem] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {defaultGalleryItems.map((it, i) => (
            <GalleryCard
              key={it.id}
              item={it}
              index={i}
              onOpen={setLightboxItem}
            />
          ))}
        </div>
      </div>

      <GalleryLightbox
        item={lightboxItem}
        open={lightboxItem !== null}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}
