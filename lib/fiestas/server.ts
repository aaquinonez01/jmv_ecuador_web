import { ssrFetch } from "@/lib/helpers/apiBase";
import type { FiestaPublic } from "./types";

/** Portada pública de una fiesta (se refresca cada minuto: los días se abren por fecha) */
export async function fetchFiesta(slug: string): Promise<FiestaPublic | null> {
  const res = await ssrFetch(`/fiestas/${encodeURIComponent(slug)}`, { revalidate: 60 });
  if (!res) return null;
  try {
    return (await res.json()) as FiestaPublic;
  } catch {
    return null;
  }
}

export interface DinamicaItem {
  slug: string;
  title: string;
  subtitle: string | null;
  intro: string | null;
  feastDate: string;
  symbolKind: "medal" | "layers" | "path";
  symbolName: string | null;
  symbolImage: string | null;
  recapPublic: boolean;
  /** Visible en la web; las ocultas se muestran como «Próximamente» o «Cerrada», sin enlace */
  published: boolean;
  startDate: string | null;
  endDate: string | null;
  dayCount: number;
  participants: number;
  comunidades: number;
}

/** Todas las dinámicas, también las ocultas (página /dinamicas) */
export async function fetchDinamicas(): Promise<{ today: string; fiestas: DinamicaItem[] } | null> {
  const res = await ssrFetch(`/fiestas`, { revalidate: 60 });
  if (!res) return null;
  try {
    return (await res.json()) as { today: string; fiestas: DinamicaItem[] };
  } catch {
    return null;
  }
}
