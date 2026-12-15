// Camino tipo mapa (fiestas con symbol.kind = "path"), p. ej. «40 días: del desierto a Jerusalén».
// Cada día pertenece a una zona (stage) que el admin elige; aquí está cómo se ve cada zona
// y la lógica de avance: los días se abren por fecha y, si la fiesta es «en orden», hay que
// completar los anteriores para entrar.

import type { DayType, FiestaMe, FiestaPublic } from "./types";

export interface Stage {
  id: string;
  name: string;
  emoji: string;
  /** Una línea: lo que se vive en esta zona */
  motto: string;
  /** Fondo de la zona en el mapa (de abajo hacia arriba) */
  from: string;
  to: string;
  /** Color del camino y de los textos sobre la zona */
  path: string;
  ink: string;
  /** Decoraciones a los lados del camino */
  decor: string[];
}

export const STAGES: Stage[] = [
  {
    id: "ceniza",
    name: "La Puerta de Ceniza",
    emoji: "🔥",
    motto: "Vuelve a mí de todo corazón",
    from: "#3a3d4a",
    to: "#5b5f6e",
    path: "#d8d2c8",
    ink: "#ffffff",
    decor: ["🔥", "🪨", "🕊️", "✝️"],
  },
  {
    id: "desierto",
    name: "El Desierto",
    emoji: "🏜️",
    motto: "Jesús, 40 días en el desierto",
    from: "#c98f3c",
    to: "#e8c27a",
    path: "#fff3d6",
    ink: "#3b2600",
    decor: ["🌵", "🦎", "☀️", "🪨", "🐪"],
  },
  {
    id: "monte",
    name: "El Monte",
    emoji: "⛰️",
    motto: "Este es mi Hijo amado: escúchenlo",
    from: "#5f7fa8",
    to: "#c9d8ec",
    path: "#ffffff",
    ink: "#0f2547",
    decor: ["🏔️", "☁️", "🌲", "✨"],
  },
  {
    id: "pozo",
    name: "El Pozo",
    emoji: "💧",
    motto: "Dame de esa agua viva",
    from: "#1f6f8b",
    to: "#5fc0d4",
    path: "#e9fbff",
    ink: "#06303d",
    decor: ["🌴", "💧", "🐑", "🏺"],
  },
  {
    id: "luz",
    name: "La Luz",
    emoji: "🕯️",
    motto: "Yo soy la luz del mundo",
    from: "#d98a2b",
    to: "#f6d97a",
    path: "#fffaf0",
    ink: "#3b2600",
    decor: ["🕯️", "✨", "🌅", "🌸"],
  },
  {
    id: "betania",
    name: "Betania",
    emoji: "🌿",
    motto: "Yo soy la resurrección y la vida",
    from: "#2f7d4a",
    to: "#8fcf8a",
    path: "#f2ffef",
    ink: "#0b3319",
    decor: ["🫒", "🌿", "🏡", "🌼"],
  },
  {
    id: "jerusalen",
    name: "Jerusalén",
    emoji: "🌴",
    motto: "¡Hosanna al Hijo de David!",
    from: "#b07a3a",
    to: "#f2e3c6",
    path: "#fffdf7",
    ink: "#3b2600",
    decor: ["🌴", "🏛️", "🫏", "🌿"],
  },
];

const FALLBACK: Stage = { ...STAGES[0], id: "camino", name: "El camino", emoji: "👣", motto: "" };

export const stageOf = (id?: string | null) => STAGES.find((s) => s.id === id) ?? FALLBACK;

/** Días que valen más (domingos de oasis y la meta) */
export const isBigDay = (t?: DayType) => t === "oasis" || t === "meta";

export const DAY_TYPE_LABEL: Record<DayType, string> = {
  normal: "Día",
  ceniza: "Miércoles de Ceniza",
  viacrucis: "Vía Crucis",
  oasis: "Oasis",
  meta: "La meta",
};

type Day = FiestaPublic["days"][number];

export type NodeState =
  /** Completado */
  | "done"
  /** El que toca hacer ahora */
  | "current"
  /** Abierto y alcanzable, pero no es el siguiente (camino sin orden o admin) */
  | "open"
  /** Su fecha ya llegó, pero faltan días anteriores por completar */
  | "blocked"
  /** Abierto por fecha pero el contenido aún no está publicado */
  | "soon"
  /** Todavía no llega su fecha */
  | "locked";

export interface Progress {
  done: Set<number>;
  /** Día que toca ahora (el primero sin completar que se puede hacer) */
  current: Day | null;
  /** Estado de cada día en el mapa */
  state: (d: Day) => NodeState;
  /** Por qué no se puede entrar a un día (null = se puede) */
  why: (d: Day) => string | null;
}

/** Avance de una persona en el camino. Los administradores pueden entrar a todo. */
export function progressOf(fiesta: FiestaPublic, me: FiestaMe | null, isAdmin = false): Progress {
  const done = new Set(me?.completed ?? me?.days.filter((d) => d.answered).map((d) => d.dayNumber) ?? []);
  const days = fiesta.days;
  const firstMissing = days.find((d) => !done.has(d.dayNumber));
  const reachable = (d: Day) => !fiesta.sequential || !firstMissing || d.dayNumber <= firstMissing.dayNumber;
  const current = firstMissing && firstMissing.state === "open" ? firstMissing : null;

  const state = (d: Day): NodeState => {
    if (done.has(d.dayNumber)) return "done";
    if (isAdmin) return d === current ? "current" : "open";
    if (d.state === "locked") return "locked";
    if (d.state === "soon") return "soon";
    if (!reachable(d)) return "blocked";
    return d === current ? "current" : "open";
  };

  const why = (d: Day): string | null => {
    switch (state(d)) {
      case "locked":
        return `Este día se abre el ${shortDateLong(d.date)}.`;
      case "soon":
        return "El contenido de este día está en preparación.";
      case "blocked":
        return firstMissing ? `Primero completa el ${firstMissing.label.toLowerCase()} del camino.` : null;
      default:
        return null;
    }
  };

  return { done, current, state, why };
}

/** "2027-02-14" → "14 de febrero" */
export function shortDateLong(date: string) {
  return new Intl.DateTimeFormat("es-EC", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

/** Zonas en el orden en que aparecen en el camino, con sus días */
export function stagesOf(days: Day[]) {
  const out: { stage: Stage; days: Day[] }[] = [];
  for (const d of days) {
    const s = stageOf(d.stage);
    const last = out.at(-1);
    if (last && last.stage.id === s.id) last.days.push(d);
    else out.push({ stage: s, days: [d] });
  }
  return out;
}

/** Desordena (para las preguntas de ordenar que vuelven a empezar) */
export function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
