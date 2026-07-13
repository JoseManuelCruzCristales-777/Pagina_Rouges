/**
 * Configuración global de TanStack Start.
 * Registra middleware de servidor que intercepta errores no controlados
 * y devuelve una página HTML de fallback en lugar de romper la respuesta.
 */
import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

/** Middleware que envuelve cada petición del servidor con manejo de errores. */
const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    // Errores HTTP intencionales (404, redirect, etc.) se re-lanzan sin modificar.
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

/** Instancia exportada que TanStack Start usa para arrancar la app. */
export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware],
}));
