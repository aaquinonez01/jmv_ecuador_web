import { cache } from "react";
import { ssrFetch } from "@/lib/helpers/apiBase";
import type { Catalogo } from "@/components/formaciones/catalogo";

// El backend invalida este tag cada vez que se cambia una ruta o una formación en el admin.
export const FORMACIONES_TAG = "formaciones_interactivas";

/** Rutas publicadas con sus estaciones (ISR 10 min + tag). Sin API (build) devuelve vacío. */
export const fetchCatalogo = cache(async (): Promise<Catalogo> => {
  const res = await ssrFetch("/formaciones/catalogo", { revalidate: 600, tags: [FORMACIONES_TAG] });
  if (!res) return { routes: [] };
  try {
    const data = (await res.json()) as Catalogo;
    return { routes: Array.isArray(data?.routes) ? data.routes : [] };
  } catch {
    return { routes: [] };
  }
});
