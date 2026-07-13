/**
 * Captura de errores fuera de banda para el servidor SSR.
 * Cuando h3 traga una excepción y devuelve un 500 genérico, server.ts
 * puede recuperar el error original gracias a este registro temporal.
 */

let lastCapturedError: { error: unknown; at: number } | undefined;
/** Tiempo de vida del error capturado antes de descartarlo (5 segundos). */
const TTL_MS = 5_000;

function record(error: unknown) {
  lastCapturedError = { error, at: Date.now() };
}

// Escucha errores síncronos y promesas rechazadas en el entorno global (Node/worker).
if (typeof globalThis.addEventListener === "function") {
  globalThis.addEventListener("error", (event) => record((event as ErrorEvent).error ?? event));
  globalThis.addEventListener("unhandledrejection", (event) =>
    record((event as PromiseRejectionEvent).reason),
  );
}

/** Devuelve el último error capturado y lo consume (solo lectura única). */
export function consumeLastCapturedError(): unknown {
  if (!lastCapturedError) return undefined;
  if (Date.now() - lastCapturedError.at > TTL_MS) {
    lastCapturedError = undefined;
    return undefined;
  }
  const { error } = lastCapturedError;
  lastCapturedError = undefined;
  return error;
}
