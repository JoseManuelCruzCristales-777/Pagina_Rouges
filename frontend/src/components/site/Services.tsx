/**
 * Sección de servicios — grilla de tarjetas con imagen, descripción y enlace a reserva.
 * Layout: grilla uniforme — 1 col móvil, 2×2 en tablet, 4 columnas en desktop.
 */
import { ArrowUpRight, Sparkles } from "lucide-react";
import { services, type Service } from "@/data/services";
import { getWhatsAppUrlForService } from "@/data/site-contact";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

/** Tarjeta individual de un servicio con animación reveal escalonada. */
function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useReveal<HTMLElement>();
  const isFeatured = !!service.featured;

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
      className={cn(
        "reveal card-rise group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card shadow-soft",
        isFeatured && "md:col-span-3 md:flex-row md:items-stretch",
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden",
          isFeatured
            ? "aspect-[16/10] md:aspect-auto md:w-[45%] md:min-h-[22rem]"
            : "aspect-[4/5]",
        )}
      >
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent md:from-charcoal/70" />

        {isFeatured && (
          <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-rouge px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground shadow-elegant">
            <Sparkles size={12} />
            Especialidad
          </span>
        )}

        {!isFeatured && (
          <div className="absolute inset-x-0 bottom-0 p-6">
            <h3 className="font-display text-2xl font-light leading-tight text-ivory">
              {service.name}
            </h3>
            {service.duration && (
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-ivory/70">
                {service.duration}
                {service.priceFrom ? ` · Desde ${service.priceFrom}` : ""}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-6 md:p-7">
        {isFeatured && (
          <div>
            <h3 className="font-display text-3xl font-light leading-tight text-foreground md:text-4xl">
              {service.name}
            </h3>
            {service.duration && (
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {service.duration}
                {service.priceFrom ? ` · Desde ${service.priceFrom}` : ""}
              </p>
            )}
          </div>
        )}

        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
          {service.description}
        </p>
        <a
          href={getWhatsAppUrlForService(service.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-[0.25em] text-rouge transition-colors hover:text-rouge-deep"
        >
          Reservar
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rouge/40 transition-all group-hover:bg-rouge group-hover:text-primary-foreground">
            <ArrowUpRight size={16} />
          </span>
        </a>
      </div>
    </article>
  );
}

export function Services() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="servicios"
      className="relative bg-gradient-to-b from-background to-secondary/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div ref={headRef} className="reveal mx-auto max-w-2xl text-center">
          <p className="divider-gold">Nuestros Servicios</p>
          <h2 className="mt-5 font-display text-4xl font-light leading-tight text-foreground md:text-5xl">
            Experiencias diseñadas para{" "}
            <span className="italic text-rouge">resaltar tu esencia</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Cada servicio se realiza con técnicas actuales, materiales premium
            y un riguroso protocolo de higiene.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
