/**
 * Configuración del enrutador de TanStack Router.
 * Combina el árbol de rutas generado automáticamente con React Query
 * para precarga y caché de datos en el cliente.
 */
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

/** Factory del router: se invoca en cliente y servidor con contexto fresco. */
export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true, // Restaura la posición de scroll al navegar atrás
    defaultPreloadStaleTime: 0, // Precarga rutas al hacer hover en enlaces
  });

  return router;
};
