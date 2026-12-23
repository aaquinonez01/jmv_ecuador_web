"use client";

import { IconoArte } from "./theotokos/Icono";
import { MedallaArte } from "./inmaculada/Medalla";
import { MantoArte } from "./virginidad/Manto";
import { AsuntaArte } from "./asuncion/Asunta";
import type { ArteId } from "./catalogo";

/** La imagen dibujada de cada formación */
export default function ArteFormacion({ arte, glow = false }: { arte: ArteId; glow?: boolean }) {
  if (arte === "icono") return <IconoArte glow={glow} />;
  if (arte === "manto") return <MantoArte glow={glow} />;
  if (arte === "asunta") return <AsuntaArte glow={glow} />;
  return <MedallaArte glow={glow} />;
}
