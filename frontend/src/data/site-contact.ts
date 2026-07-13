/** Datos de contacto del salón — centralizados para fácil actualización y futura BD. */
export const salonContact = {
  phoneDisplay: "951 169 2126",
  phoneTel: "9511692126",
  phoneWhatsApp: "9511692126",
  whatsappUrl: "https://wa.me/9511692126",
  email: "hola@salonrouges.com",
} as const;

/** Redes sociales del salón — agregar URLs aquí cuando estén disponibles. */
export const salonSocial = {
  instagram: "https://www.instagram.com/salon.rouges?igsh=MXVtaDFnd3VwOTFsaQ==",
  facebook: "https://www.facebook.com/share/1DhhQP94ua/?mibextid=wwXIfr",
  tiktok: "https://www.tiktok.com/@salonrouges?_r=1&_t=ZS-97XfzoG9G2X",
} as const;

/** Mensajes de WhatsApp según el servicio desde el que se hace clic. */
const serviceWhatsAppMessages: Record<string, string> = {
  color:
    "Hola, me gustaría agendar una cita para *Diseños de Color* en Salon Rouge's. ¿Tienen disponibilidad?",
  cortes:
    "Hola, me gustaría agendar una cita para un *Corte* en Salon Rouge's. ¿Tienen disponibilidad?",
  unas:
    "Hola, me gustaría agendar una cita para servicio de *Uñas* en Salon Rouge's. ¿Tienen disponibilidad?",
  depilaciones:
    "Hola, me gustaría agendar una cita para *Depilaciones* en Salon Rouge's. ¿Tienen disponibilidad?",
};

const defaultWhatsAppMessage =
  "Hola, me gustaría agendar una cita en Salon Rouge's. ¿Tienen disponibilidad?";

/** Construye la URL de WhatsApp con un mensaje codificado. */
export function buildWhatsAppUrl(message: string): string {
  return `${salonContact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

/** URL de WhatsApp con mensaje según el id del servicio (color, cortes, unas…). */
export function getWhatsAppUrlForService(serviceId?: string): string {
  const message =
    serviceId && serviceWhatsAppMessages[serviceId]
      ? serviceWhatsAppMessages[serviceId]
      : defaultWhatsAppMessage;
  return buildWhatsAppUrl(message);
}

/** Mensaje completo al enviar el formulario de reserva. */
export function buildBookingWhatsAppUrl(data: {
  name: string;
  phone: string;
  service: string;
  message?: string;
}): string {
  const lines = [
    `Hola, soy *${data.name}*. Me gustaría agendar una cita en Salon Rouge's.`,
    "",
    `📋 *Servicio:* ${data.service}`,
    `📞 *Mi teléfono:* ${data.phone}`,
  ];
  if (data.message?.trim()) {
    lines.push("", data.message.trim());
  }
  return buildWhatsAppUrl(lines.join("\n"));
}
