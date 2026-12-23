// Catálogo de formaciones interactivas: eje → ruta → estación (formación).
// Las rutas y estaciones se administran en /admin/formaciones-interactivas y llegan del
// backend (lib/formaciones/catalogo.server.ts). Aquí quedan los tipos, los cinco ejes
// (fijos, los mismos de itinerarios y biblioteca) y el registro de las formaciones que
// ya tienen su contenido programado en la web: el slug las une con el catálogo.

export type ArteId = "icono" | "medalla" | "manto" | "asunta";

/** Formaciones con contenido interactivo en la web (carpeta propia + página en /formacion/<slug>) */
export const PROGRAMADAS: Record<string, { arte: ArteId }> = {
  "maria-madre-de-dios": { arte: "icono" },
  "virginidad-perpetua": { arte: "manto" },
  "inmaculada-concepcion": { arte: "medalla" },
  asuncion: { arte: "asunta" },
};

export const EJES = [
  { id: "humano", nombre: "Eje humano", emoji: "🌱" },
  { id: "cristocentrico", nombre: "Eje cristocéntrico", emoji: "✝️" },
  { id: "mariano", nombre: "Eje mariano", emoji: "💙" },
  { id: "vicenciano", nombre: "Eje vicenciano", emoji: "🤝" },
  { id: "eclesial", nombre: "Eje eclesial", emoji: "⛪" },
] as const;
export type EjeId = (typeof EJES)[number]["id"];

export const PUNTOS_POR_FORMACION = 20;

export type EstadoEstacion = "borrador" | "pronto" | "publicada";

export interface Estacion {
  slug: string;
  title: string;
  keyword: string | null;
  /** Etiqueta de la estación (p. ej. el nombre del dogma) */
  label: string | null;
  /** Nota breve (p. ej. cuándo se proclamó) */
  note: string | null;
  feast: string | null;
  hook: string | null;
  includes: string[];
  emoji: string | null;
  status: EstadoEstacion;
  points: number | null;
}

export interface Ruta {
  id: string;
  slug: string;
  axis: EjeId;
  name: string;
  motto: string | null;
  subtitle: string | null;
  description: string | null;
  /** Cómo se llama cada estación: «Estación», «Dogma», «Virtud»… */
  stationWord: string;
  lessons: Estacion[];
}

export interface Catalogo {
  routes: Ruta[];
}

export const hrefFormacion = (slug: string) => `/formacion/${slug}`;
export const hrefRuta = (slug: string) => `/formacion/interactivas/${slug}`;
export const HUB_HREF = "/formacion/interactivas";

/** Se puede vivir: publicada en el admin y con su contenido programado */
export const abierta = (e: Pick<Estacion, "slug" | "status">) => e.status === "publicada" && e.slug in PROGRAMADAS;
export const arteDe = (slug: string): ArteId | null => PROGRAMADAS[slug]?.arte ?? null;
export const puntosDe = (e: Pick<Estacion, "points">) => e.points ?? PUNTOS_POR_FORMACION;
export const ejeDe = (id: string) => EJES.find((e) => e.id === id) ?? EJES[0];

/** Lo justo de una estación para mostrarla en la navegación de la ruta */
export interface EstacionNav {
  slug: string;
  title: string;
  label: string | null;
  hook: string | null;
  abierta: boolean;
}

export interface Posicion {
  ruta: { slug: string; name: string; stationWord: string };
  /** Las estaciones de la ruta, en orden */
  estaciones: EstacionNav[];
  numero: number;
  total: number;
  anterior: EstacionNav | null;
  siguiente: EstacionNav | null;
}

/** Dónde está una formación dentro de su ruta (null si no está en ninguna ruta publicada) */
export function posicion(cat: Catalogo, slug: string): Posicion | null {
  for (const r of cat.routes) {
    const i = r.lessons.findIndex((l) => l.slug === slug);
    if (i < 0) continue;
    const estaciones: EstacionNav[] = r.lessons.map((l) => ({ slug: l.slug, title: l.title, label: l.label, hook: l.hook, abierta: abierta(l) }));
    return {
      ruta: { slug: r.slug, name: r.name, stationWord: r.stationWord },
      estaciones,
      numero: i + 1,
      total: estaciones.length,
      anterior: i > 0 ? estaciones[i - 1] : null,
      siguiente: i < estaciones.length - 1 ? estaciones[i + 1] : null,
    };
  }
  return null;
}
