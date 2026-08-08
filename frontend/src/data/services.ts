/**
 * Catálogo de servicios y horarios del salón.
 *
 * ESTADO ACTUAL: array estático con imágenes locales en src/assets/.
 * FUTURO: el admin editará servicios e imágenes vía Supabase;
 *         `Service.image` ya es string (URL), listo para Storage/BD.
 */
import colorImg from "@/assets/service-color.png";
import cutsImg from "@/assets/service-cuts.jpg";
import nailsImg from "@/assets/service-nails.png";
import waxingImg from "@/assets/service-waxing.jpg";
import peinadoImg from "@/assets/service-peinado-maquillaje.jpg";
import caballeroImg from "@/assets/service-cortes-caballero.jpg";
import cejasImg from "@/assets/service-microblading.jpg";
import pestanasImg from "@/assets/service-lifting-pestanas.jpg";

/** Modelo de un servicio ofrecido en el salón. */
export type Service = {
  id: string;
  name: string;
  description: string;
  image: string;
  featured?: boolean;
  duration?: string;
  priceFrom?: string;
};

/** Listado estático — reemplazar por supabase.from('services').select() */
export const services: Service[] = [
  {
    id: "color",
    name: "Diseños de Color",
    description:
      "Balayage, mechas, color total y tendencias actuales con productos premium para un brillo de pasarela.",
    image: colorImg,
    duration: "90–180 min",
  },
  {
    id: "cortes",
    name: "Cortes",
    description:
      "Cortes a medida que realzan tu estilo, textura y forma de rostro. Asesoría personalizada incluida.",
    image: cutsImg,
    duration: "15–30 min",
  },
  {
    id: "cortes-caballero",
    name: "Cortes de Caballero",
    description:
      "Cortes masculinos clásicos y actuales, con acabado limpio y asesoría según tu estilo y tipo de cabello.",
    image: caballeroImg,
    duration: "20–40 min",
  },
  {
    id: "peinado-maquillaje",
    name: "Peinado y Maquillaje",
    description:
      "Peinados y maquillaje para toda ocasión: eventos, graduaciones, bodas y sesiones especiales con acabado profesional.",
    image: peinadoImg,
    duration: "60–120 min",
  },
  {
    id: "cejas",
    name: "Diseño de Cejas",
    description:
      "Diseño y perfilado de cejas adaptado a tu rostro, para un marco natural, limpio y armonioso.",
    image: cejasImg,
    duration: "20–40 min",
  },
  {
    id: "lifting-pestanas",
    name: "Lifting de Pestañas",
    description:
      "Lifting que curva y realza tus pestañas naturales, aportando apertura de mirada sin extensiones.",
    image: pestanasImg,
    duration: "45–75 min",
  },
  {
    id: "unas",
    name: "Uñas",
    description:
      "Manicure, pedicure y nail art con esmaltes de larga duración en un entorno impecablemente higiénico.",
    image: nailsImg,
    duration: "60–90 min",
  },
  {
    id: "depilaciones",
    name: "Depilaciones",
    description:
      "Depilación facial y corporal con técnicas suaves y materiales de un solo uso para tu seguridad.",
    image: waxingImg,
    duration: "10–30 min",
  },
];

/** Modelo de un bloque de horario semanal. */
export type Schedule = {
  day: string;
  hours: string;
  note?: string;
};

/** Horarios de atención — editar aquí o cargar desde backend. */
export const schedule: Schedule[] = [
  { day: "Lunes – Viernes", hours: "11:00 AM – 9:00 PM" },
  { day: "Sábado", hours: "11:00 AM – 8:00 PM" },
  { day: "Domingo", hours: "Únicamente con cita previa", note: "Reserva con anticipación" },
];
