/**
 * Sección "Sobre Nosotros" — editorial premium minimalista.
 * Foto vertical + tipografía elegante. Sin métricas ni tarjetas.
 */
import { defaultSiteMedia } from "@/data/site-media";
import { useReveal } from "@/hooks/use-reveal";
import {
  BadgeCheck,
  Heart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

/** Beneficios — fila horizontal limpia, sin cajas. */
const benefits = [
  { label: "Atención personalizada", Icon: Heart },
  { label: "Productos profesionales", Icon: Sparkles },
  { label: "Técnicas certificadas", Icon: BadgeCheck },
  { label: "Ambiente higiénico", Icon: ShieldCheck },
] as const;

export function About() {
  const imageRef = useReveal<HTMLElement>();
  const textRef = useReveal<HTMLDivElement>();
  const benefitsRef = useReveal<HTMLUListElement>();

  return (
    <section
      id="nosotros"
      className="relative overflow-hidden py-[140px]"
      style={{
        backgroundColor: "#5A0F19",
        backgroundImage:
          "radial-gradient(ellipse 70% 55% at 78% 35%, rgba(122, 40, 52, 0.45) 0%, transparent 70%)",
      }}
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-20">
          {/* ── Izquierda: fotografía ── */}
          <figure ref={imageRef} className="reveal-scale mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{
                boxShadow: "0 24px 60px -28px rgba(0, 0, 0, 0.55)",
              }}
            >
              <img
                src={defaultSiteMedia.about}
                alt="Fabiola Sánchez, estilista profesional"
                width={1024}
                height={1280}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-[center_12%]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-black/20"
                aria-hidden
              />
            </div>

            <figcaption className="mt-8 text-center lg:text-left">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.32em] text-white">
                Fabiola Sánchez
              </p>
              <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.28em] text-white/55">
                Fundadora & Estilista
              </p>
            </figcaption>
          </figure>

          {/* ── Derecha: tipografía ── */}
          <div ref={textRef} className="reveal min-w-0 text-center lg:text-left">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.42em] text-[#C9A96E]">
              Sobre Nosotros
            </p>

            <h2 className="mt-8 font-editorial text-3xl font-normal leading-[1.25] tracking-[-0.01em] text-white sm:text-4xl md:text-[2.65rem] md:leading-[1.28]">
              La belleza comienza cuando cada detalle se trabaja con{" "}
              <span className="italic text-[#C9A96E]">pasión</span>.
            </h2>

            <div className="mx-auto mt-10 max-w-lg space-y-5 lg:mx-0">
              <p className="font-sans text-[15px] font-light leading-[1.85] text-white/65">
                Con más de 18 años de experiencia, Fabiola Sánchez ha creado un
                espacio donde cada cliente recibe atención personalizada,
                técnicas profesionales y productos de alta calidad.
              </p>
              <p className="font-sans text-[15px] font-light leading-[1.85] text-white/65">
                Cada servicio está pensado para resaltar tu estilo con elegancia,
                confianza y resultados que perduran.
              </p>
            </div>

            {/* Beneficios — 4 columnas / 2 en móvil, sin cajas */}
            <ul
              ref={benefitsRef}
              className="reveal mt-14 grid grid-cols-2 gap-x-8 gap-y-10 sm:gap-x-10 lg:grid-cols-4"
            >
              {benefits.map((b, i) => (
                <li
                  key={b.label}
                  className="flex flex-col items-center gap-3 lg:items-start"
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <b.Icon
                    size={20}
                    strokeWidth={1.25}
                    className="text-[#C9A96E]"
                    aria-hidden
                  />
                  <span className="max-w-[9rem] font-sans text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-white/80">
                    {b.label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-14 flex justify-center lg:justify-start">
              <a
                href="#reservar"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-[#3D0A11] px-9 py-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-white transition-all duration-400 hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#5A0F19]"
              >
                Reserva tu cita
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
