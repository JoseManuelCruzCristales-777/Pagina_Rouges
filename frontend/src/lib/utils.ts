/**
 * Utilidades compartidas de clases CSS.
 * Combina clsx (condicionales) con tailwind-merge (evita conflictos de Tailwind).
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Une clases de Tailwind de forma segura, resolviendo duplicados. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
