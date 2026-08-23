/**
 * Sección "Productos que utilizamos" — marcas profesionales del salón.
 * Filtro dinámico por marca con animación al cambiar categoría.
 */
import { useMemo, useState, type ComponentType } from "react";
import { Droplets, FlaskConical, Leaf, Palette } from "lucide-react";
import {
  productBrands,
  salonProducts,
  type ProductBrand,
  type SalonProduct,
} from "@/data/products";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const brandIcons: Record<ProductBrand, ComponentType<{ size?: number; className?: string }>> = {
  avvyna: Droplets,
  pravana: Palette,
  "tec-italy": FlaskConical,
  "el-barbaro": Leaf,
};

function ProductCard({ product, index }: { product: SalonProduct; index: number }) {
  const ref = useReveal<HTMLElement>();
  const Icon = brandIcons[product.brand];

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${index * 60}ms` }}
      className="reveal card-rise group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/15 to-transparent" />

        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ivory/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal backdrop-blur-sm">
          <Icon size={11} className="text-rouge" />
          {product.brandLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
        <div>
          <h3 className="font-display text-2xl font-light leading-tight text-foreground md:text-[1.65rem]">
            {product.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        </div>

        <ul className="mt-auto flex flex-wrap gap-2 border-t border-border pt-4">
          {product.highlights.map((item) => (
            <li
              key={item}
              className="rounded-full bg-rouge-soft/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-rouge-deep"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Products() {
  const headRef = useReveal<HTMLDivElement>();
  const [activeBrand, setActiveBrand] = useState<ProductBrand | "all">("all");

  const filtered = useMemo(
    () =>
      activeBrand === "all"
        ? salonProducts
        : salonProducts.filter((p) => p.brand === activeBrand),
    [activeBrand],
  );

  return (
    <section
      id="productos"
      className="relative overflow-hidden bg-gradient-to-b from-secondary/30 via-background to-background pt-24 pb-10 md:pt-32 md:pb-14"
    >
      <div
        className="pointer-events-none absolute -left-24 top-32 h-80 w-80 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gold-soft)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-20 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--rouge-soft)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div ref={headRef} className="reveal mx-auto max-w-2xl text-center">
          <p className="divider-gold">Productos que utilizamos</p>
          <h2 className="mt-5 font-display text-4xl font-light leading-tight text-foreground md:text-5xl">
            Marcas profesionales,{" "}
            <span className="italic text-rouge">resultados de salón</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Trabajamos exclusivamente con líneas de alta gama seleccionadas por
            Fabiola para garantizar salud capilar, color duradero y acabados
            impecables.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {productBrands.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => setActiveBrand(brand.id)}
              className={cn(
                "rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300",
                activeBrand === brand.id
                  ? "bg-gradient-rouge text-primary-foreground shadow-elegant"
                  : "border border-border bg-card text-muted-foreground hover:border-rouge/40 hover:text-rouge",
              )}
            >
              {brand.label}
            </button>
          ))}
        </div>

        <div
          key={activeBrand}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7 animate-fade-up"
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <p className="reveal mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          Cada servicio se personaliza según tu tipo de cabello. En tu cita,
          Fabiola te recomendará el protocolo y los productos ideales para ti.
        </p>
      </div>
    </section>
  );
}
