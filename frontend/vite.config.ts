/**
 * Configuración de Vite para Salon Rouge's.
 *
 * @lovable.dev/vite-tanstack-config ya incluye internamente — NO añadir manualmente
 * o la app se romperá por plugins duplicados:
 *   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro,
 *     componentTagger (solo dev), inyección de env VITE_*, alias @, dedupe React/TanStack,
 *     plugins de error logger y detección de sandbox (port/host/strictPort).
 *
 * Config adicional se pasa vía defineConfig({ vite: { ... }, etc... }) si hace falta.
 */
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirige el entry del servidor de TanStack Start a src/server.ts (nuestro wrapper de errores SSR).
    // Nitro/Vite construye el deploy a partir de este archivo.
    server: { entry: "server" },
  },
  // Forzar salida compatible con Vercel (evita el preset cloudflare-module por defecto).
  nitro: {
    preset: "vercel",
  },
});
