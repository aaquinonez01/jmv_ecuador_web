"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

// La figura del pesebre de un día, de cerca (recortada del lienzo de 400×400 de su capa),
// o el regalo cerrado mientras no se gane. Se usa en el calendario y en cada día.

/** Dónde está cada figura dentro de su capa: x, y y cuánto acercar */
const FOCUS: Record<string, [number, number, number]> = {
  "1-establo": [200, 205, 1.6],
  "2-estrella": [200, 60, 2.6],
  "3-pesebre": [200, 285, 3],
  "4-buey-burro": [212, 242, 2.2],
  "5-ovejas": [205, 342, 1.7],
  "6-pastores": [200, 292, 1.5],
  "7-angel": [322, 108, 2.6],
  "8-jose": [142, 258, 2.6],
  "9-maria": [252, 266, 2.6],
  "10-nino": [200, 262, 2.8],
};

export function focusOf(url?: string | null): [number, number, number] {
  const key = (url ?? "").split("/").pop()?.replace(".svg", "") ?? "";
  return FOCUS[key] ?? [200, 200, 1.4];
}

/** La figura ganada, de cerca, sobre la noche de Belén */
export function Figura({ layer, className = "" }: { layer?: string | null; className?: string }) {
  const [fx, fy, zoom] = focusOf(layer);
  return (
    <div className={`relative aspect-square overflow-hidden rounded-[1.4rem] border-2 border-[#ffd36e]/70 bg-[radial-gradient(circle_at_50%_40%,#2b4f8f,#0b1733)] ${className}`}>
      {layer && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={layer}
          alt=""
          className="absolute inset-0 h-full w-full"
          style={{ transform: `scale(${zoom})`, transformOrigin: `${(fx / 400) * 100}% ${(fy / 400) * 100}%` }}
        />
      )}
      <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-[#2fa36b] text-white shadow">
        <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
      </span>
    </div>
  );
}

/** El regalo cerrado (papel, cinta y moño); `shake` cuando es el de hoy */
export function RegaloCerrado({
  wrap,
  label,
  shake = false,
  dim = false,
  star = false,
  className = "",
  children,
}: {
  wrap: { box: string; ribbon: string };
  label: string;
  shake?: boolean;
  dim?: boolean;
  star?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`relative aspect-square overflow-hidden rounded-[1.4rem] shadow-[0_6px_0_rgba(0,0,0,0.35)] ${className}`}
      style={{ background: wrap.box, filter: dim ? "saturate(0.55) brightness(0.8)" : undefined }}
      animate={shake && !reduce ? { rotate: [0, -4, 4, -3, 3, 0], scale: [1, 1.04, 1] } : undefined}
      transition={shake ? { duration: 1.2, repeat: Infinity, repeatDelay: 1.4 } : undefined}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-[16%] -translate-x-1/2" style={{ background: wrap.ribbon }} />
      <span aria-hidden="true" className="absolute inset-x-0 top-[38%] h-[16%]" style={{ background: wrap.ribbon }} />
      <span aria-hidden="true" className="absolute left-1/2 top-[30%] -translate-x-1/2 text-4xl drop-shadow">
        🎀
      </span>
      <span className="absolute inset-x-0 bottom-2 text-center font-display text-4xl font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">{label}</span>
      {star && (
        <span aria-hidden="true" className="absolute left-2 top-2 text-2xl">
          ⭐
        </span>
      )}
      {children}
    </motion.div>
  );
}

export const WRAPS = [
  { box: "linear-gradient(160deg,#d3302f,#8f1f1e)", ribbon: "#ffd36e" },
  { box: "linear-gradient(160deg,#2f8f5b,#1a5e3a)", ribbon: "#ffe7a3" },
  { box: "linear-gradient(160deg,#2f5fa8,#1b3a6e)", ribbon: "#f5c867" },
  { box: "linear-gradient(160deg,#b0478f,#6e2257)", ribbon: "#ffe7a3" },
  { box: "linear-gradient(160deg,#c98a12,#8a5a00)", ribbon: "#fff3c4" },
];
export const GOLD_WRAP = { box: "linear-gradient(160deg,#ffd36e,#c98a12)", ribbon: "#d3302f" };
