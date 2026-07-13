/**
 * Punto de entrada del servidor SSR (Server-Side Rendering).
 * TanStack Start delega las peticiones HTTP aquí; este archivo envuelve
 * el handler original para capturar errores y mostrar una página amigable.
 */
import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

/** Contrato mínimo del módulo de servidor generado por TanStack Start. */
type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

/** Promesa singleton: el entry del servidor se carga una sola vez. */
let serverEntryPromise: Promise<ServerEntry> | undefined;

/** Carga perezosa del handler SSR de TanStack Start. */
async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

/**
 * h3 (el servidor interno) convierte excepciones no capturadas en un 500 genérico
 * con cuerpo JSON `{"unhandled":true,"message":"HTTPError"}` — un try/catch
 * dentro del handler no alcanza esos casos. Esta función detecta esa respuesta
 * y la reemplaza por HTML legible para el usuario.
 */
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

/** Handler exportado que Nitro/Cloudflare invoca en cada petición. */
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
