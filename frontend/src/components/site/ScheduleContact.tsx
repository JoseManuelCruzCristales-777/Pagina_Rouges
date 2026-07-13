/**
 * Sección combinada de horarios y formulario de contacto/reserva.
 * Al enviar el formulario abre WhatsApp con los datos del cliente.
 */
import { useEffect, useState } from "react";
import { Clock, MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { schedule, services } from "@/data/services";
import {
  buildBookingWhatsAppUrl,
  salonContact,
  salonMapsEmbedUrl,
  salonMapsUrl,
} from "@/data/site-contact";
import { useReveal } from "@/hooks/use-reveal";

export function ScheduleContact() {
  const leftRef = useReveal<HTMLDivElement>();
  const rightRef = useReveal<HTMLDivElement>();
  const mapRef = useReveal<HTMLDivElement>();
  const [serviceDefault, setServiceDefault] = useState("");

  // Si llegan desde un enlace ?servicio=cortes#reservar, prellenamos el campo
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const servicioId = params.get("servicio");
    if (!servicioId) return;
    const match = services.find((s) => s.id === servicioId);
    if (match) setServiceDefault(match.name);
  }, []);

  return (
    <section
      id="horarios"
      className="relative overflow-hidden bg-gradient-to-br from-rouge-deep via-rouge to-rouge-deep py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gold)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "var(--gold)" }}
        aria-hidden
      />

      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16 lg:px-10">
        <div ref={leftRef} className="reveal-left text-ivory lg:pr-4">
          <p className="divider-gold !text-gold">Horarios</p>
          <h2 className="mt-4 font-display text-3xl font-light leading-tight sm:text-4xl lg:text-5xl">
            Te esperamos a la{" "}
            <span className="italic text-gold">hora que prefieras</span>
          </h2>
          <p className="mt-4 max-w-md text-sm text-ivory/80 sm:text-base">
            Reserva con anticipación para asegurar tu espacio. Las citas
            dominicales se confirman directamente con la propietaria.
          </p>

          <ul className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
            {schedule.map((s) => (
              <li
                key={s.day}
                className="flex items-start gap-3 border-b border-ivory/15 pb-4 sm:gap-4 sm:pb-5"
              >
                <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold sm:h-10 sm:w-10">
                  <Clock size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-gold/90 sm:text-xs sm:tracking-[0.3em]">
                    {s.day}
                  </p>
                  <p className="mt-0.5 font-display text-xl font-light sm:mt-1 sm:text-2xl">
                    {s.hours}
                  </p>
                  {s.note && (
                    <p className="mt-1 text-xs italic text-ivory/60">
                      {s.note}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div
          id="reservar"
          ref={rightRef}
          className="reveal-right mx-auto w-full max-w-xl scroll-mt-24 rounded-[30px] bg-ivory/95 px-8 py-10 text-foreground shadow-elegant backdrop-blur sm:px-10 sm:py-12 lg:mx-0 lg:max-w-none lg:self-center"
        >
          <p className="divider-gold text-center sm:text-left">Agenda tu Cita</p>
          <h3 className="mt-5 text-center font-display text-2xl font-light leading-snug sm:mt-6 sm:text-left sm:text-3xl">
            Déjanos tus datos y te confirmamos por WhatsApp.
          </h3>

          <form
            id="contacto"
            className="mt-8 space-y-6 sm:mt-10 sm:space-y-7"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              const name = String(data.get("name") ?? "").trim();
              const phone = String(data.get("phone") ?? "").trim();
              const service = String(data.get("service") ?? "").trim();
              const message = String(data.get("message") ?? "").trim();

              if (!name || !phone || !service) {
                alert("Por favor completa nombre, teléfono y servicio.");
                return;
              }

              window.open(
                buildBookingWhatsAppUrl({ name, phone, service, message }),
                "_blank",
                "noopener,noreferrer",
              );
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2 sm:gap-6">
              <Field label="Nombre" name="name" placeholder="Tu nombre" required />
              <Field
                label="Teléfono"
                name="phone"
                type="tel"
                placeholder={salonContact.phoneDisplay}
                required
              />
            </div>
            <Field
              label="Servicio de interés"
              name="service"
              placeholder="Ej. Balayage"
              defaultValue={serviceDefault}
              required
            />
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Mensaje
              </label>
              <textarea
                rows={3}
                name="message"
                placeholder="Cuéntanos qué necesitas…"
                className="w-full resize-none rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none transition-colors focus:border-rouge focus:ring-2 focus:ring-rouge/20"
              />
            </div>
            <button
              type="submit"
              className="btn-glow inline-flex w-full items-center justify-center rounded-full bg-gradient-rouge px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-primary-foreground"
            >
              Enviar por WhatsApp
            </button>
          </form>

          <div className="mt-10 flex flex-col gap-4 border-t border-border pt-7 text-sm text-muted-foreground sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-4 sm:pt-6">
            <a
              href={`tel:${salonContact.phoneTel}`}
              className="inline-flex min-w-0 items-center gap-2.5 hover:text-rouge sm:gap-3"
            >
              <Phone size={16} className="shrink-0 text-rouge" />
              <span className="truncate">{salonContact.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${salonContact.email}`}
              className="inline-flex min-w-0 items-center gap-2.5 hover:text-rouge sm:gap-3"
            >
              <Mail size={16} className="shrink-0 text-rouge" />
              <span className="truncate">{salonContact.email}</span>
            </a>
            <a
              href={salonMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2.5 hover:text-rouge sm:gap-3 sm:basis-full"
            >
              <MapPin size={16} className="mt-0.5 shrink-0 text-rouge" />
              <span className="leading-snug">{salonContact.address}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Ubicación + Google Maps */}
      <div
        id="ubicacion"
        ref={mapRef}
        className="reveal mx-auto mt-16 max-w-6xl scroll-mt-24 px-5 sm:mt-20 sm:px-6 lg:px-10"
      >
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="divider-gold !text-gold">Ubicación</p>
            <h3 className="mt-4 font-display text-2xl font-light text-ivory sm:text-3xl">
              Visítanos en{" "}
              <span className="italic text-gold">nuestro estudio</span>
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/75">
              {salonContact.address}
            </p>
          </div>
          <a
            href={salonMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-all hover:border-gold hover:text-gold"
          >
            Abrir en Maps
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-ivory/15 shadow-elegant">
          <iframe
            title="Ubicación de Salon Rouge's en Google Maps"
            src={salonMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-[280px] w-full border-0 sm:h-[360px] md:h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required={required}
        className="w-full rounded-full border border-border bg-background px-5 py-4 text-sm outline-none transition-colors focus:border-rouge focus:ring-2 focus:ring-rouge/20"
      />
    </div>
  );
}
