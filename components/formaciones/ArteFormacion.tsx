"use client";

import { IconoArte } from "./theotokos/Icono";
import { MedallaArte } from "./inmaculada/Medalla";
import type { ArteId } from "./catalogo";

/** La imagen dibujada de cada formación */
export default function ArteFormacion({ arte, glow = false }: { arte: ArteId; glow?: boolean }) {
  return arte === "icono" ? <IconoArte glow={glow} /> : <MedallaArte glow={glow} />;
}
