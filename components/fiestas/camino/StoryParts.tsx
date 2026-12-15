"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Hand } from "lucide-react";
import type { Stage } from "@/lib/fiestas/camino";
import { cn } from "@/lib/utils";

// Piezas visuales de la historia del día: el dato que se voltea, los capítulos con su
// imagen (signo, Palabra, Papa, vicentinos) y una pausa para respirar.

export type ChapterKind = "signo" | "palabra" | "papa" | "vicentino" | "otro";

export function chapterKind(title: string): ChapterKind {
  const t = title.toLowerCase();
  if (/signo/.test(t)) return "signo";
  if (/palabra|evangelio/.test(t)) return "palabra";
  if (/papa|le[oó]n xiv|iglesia dice/.test(t)) return "papa";
  if (/vicentin|vicenciano|san vicente/.test(t)) return "vicentino";
  return "otro";
}

/** El emoji del signo, según lo que dice el texto */
const SIGNS: [RegExp, string][] = [
  [/silla/i, "🪑"],
  [/manta|pañal/i, "🧣"],
  [/l[aá]mpara|luz led/i, "🪔"],
  [/puerta/i, "🚪"],
  [/\bpan\b/i, "🍞"],
  [/olivo|rama/i, "🫒"],
  [/herramienta/i, "🛠️"],
  [/estrella/i, "⭐"],
  [/ni[ñn]o jes[uú]s|imagen del ni[ñn]o/i, "👶"],
  [/pesebre/i, "🌾"],
  [/vela/i, "🕯️"],
  [/piedra/i, "🪨"],
  [/c[aá]ntaro|agua/i, "🏺"],
  [/palma/i, "🌿"],
  [/cruz/i, "✝️"],
  [/ceniza/i, "🔥"],
];
export const signEmoji = (text: string) => SIGNS.find(([re]) => re.test(text))?.[1] ?? "✨";

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
};

/** El gancho del día como tarjeta «¿Sabías que…?» que se voltea al tocarla */
export function DatoCard({ text, stage, children }: { text: string; stage: Stage; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const question = text.trim().startsWith("¿");
  const label = question ? "Para pensar" : "¿Sabías que…?";
  return (
    <motion.div {...reveal} className="[perspective:1200px]">
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className="relative block w-full text-left"
        animate={{ rotateY: open && !reduce ? 360 : 0 }}
        transition={{ duration: 0.7 }}
      >
        <div
          className="relative overflow-hidden rounded-[1.75rem] border-2 p-6 shadow-[0_6px_0_rgba(0,0,0,0.3)] sm:p-7"
          style={{ background: `linear-gradient(150deg, ${stage.to} 0%, ${stage.from} 100%)`, borderColor: "rgba(255,231,163,0.6)" }}
        >
          <span aria-hidden="true" className="absolute -right-4 -top-6 text-[6.5rem] leading-none opacity-20">
            {question ? "❓" : "💡"}
          </span>
          <p className="relative mb-2 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider" style={{ color: "#3d1d4f" }}>
            {question ? "🤔" : "💡"} {label}
          </p>
          {open ? (
            <p className="relative font-display text-[1.3rem] leading-snug text-white sm:text-[1.5rem]">{children}</p>
          ) : (
            <div className="relative">
              <p className="font-display text-[1.3rem] leading-snug text-white/95 sm:text-[1.5rem]">{text.split(/(?<=[.?!])\s/)[0].slice(0, 70)}…</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/25 px-4 py-2 text-sm font-semibold text-white">
                <Hand className="h-4 w-4" aria-hidden="true" /> Toca para descubrir
              </p>
            </div>
          )}
        </div>
      </motion.button>
    </motion.div>
  );
}

/** Estilo e imagen de cada tipo de capítulo */
const LOOK: Record<ChapterKind, { bg: string; border: string; badge: string; badgeInk: string; tag: string }> = {
  signo: { bg: "linear-gradient(160deg, rgba(255,211,110,0.16), rgba(255,255,255,0.03))", border: "rgba(255,211,110,0.45)", badge: "#ffd36e", badgeInk: "#3b2600", tag: "El signo" },
  palabra: { bg: "linear-gradient(160deg, #f6ead0 0%, #e9d6ae 100%)", border: "#c9a66b", badge: "#7a4b22", badgeInk: "#fff6e3", tag: "La Palabra" },
  papa: { bg: "linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,215,0,0.08))", border: "rgba(255,226,120,0.55)", badge: "#ffe27a", badgeInk: "#4a3a00", tag: "El Papa" },
  vicentino: { bg: "linear-gradient(160deg, rgba(59,111,182,0.32), rgba(59,111,182,0.08))", border: "rgba(122,166,230,0.55)", badge: "#3b6fb6", badgeInk: "#ffffff", tag: "Vicentinos" },
  otro: { bg: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.12)", badge: "#f5b83d", badgeInk: "#3b2600", tag: "" },
};

/** La imagen del capítulo: un medallón animado */
export function ChapterArt({ kind, emoji, figure }: { kind: ChapterKind; emoji: string; figure?: { url: string; name: string } | null }) {
  const reduce = useReducedMotion();
  const icon = kind === "signo" ? emoji : kind === "palabra" ? "📖" : kind === "papa" ? "⛪" : kind === "vicentino" ? "💙" : emoji;
  return (
    <div className="flex items-center gap-3">
      <motion.span
        aria-hidden="true"
        className={cn(
          "grid h-20 w-20 shrink-0 place-items-center rounded-full text-5xl",
          kind === "palabra" ? "bg-[#7a4b22]/15" : "bg-white/10",
        )}
        style={{ boxShadow: kind === "palabra" ? "0 0 0 6px rgba(122,75,34,0.12)" : "0 0 0 6px rgba(255,255,255,0.06), 0 0 40px -6px rgba(255,211,110,0.55)" }}
        animate={reduce ? undefined : { y: [0, -5, 0], rotate: kind === "signo" ? [0, -4, 4, 0] : 0 }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        {icon}
      </motion.span>
      {kind === "signo" && figure && (
        <div className="flex items-center gap-2">
          <span className="text-2xl text-white/50" aria-hidden="true">
            +
          </span>
          <div className="relative h-20 w-20 overflow-hidden rounded-2xl border-2 border-[#ffd36e]/70 bg-[radial-gradient(circle_at_50%_40%,#2b4f8f,#0b1733)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={figure.url} alt={figure.name} className="absolute inset-0 h-full w-full" style={figureStyle(figure.url)} />
          </div>
          <p className="max-w-[7rem] text-xs font-semibold leading-tight text-[#ffe7a3]">
            Hoy llega
            <br />
            <span className="text-sm text-white">{figure.name}</span>
          </p>
        </div>
      )}
    </div>
  );
}

/** Acerca la figura del pesebre (capas de 400×400) */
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
function figureStyle(url: string): React.CSSProperties {
  const key = url.split("/").pop()?.replace(".svg", "") ?? "";
  const [fx, fy, z] = FOCUS[key] ?? [200, 200, 1.4];
  return { transform: `scale(${z})`, transformOrigin: `${(fx / 400) * 100}% ${(fy / 400) * 100}%` };
}

export const chapterLook = (k: ChapterKind) => LOOK[k];

/** Pausa de silencio: un círculo que respira */
export function Pausa() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  return (
    <motion.div {...reveal} className="flex flex-col items-center rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-8 text-center">
      <div className="relative grid h-28 w-28 place-items-center">
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#ffd36e]/25"
          animate={reduce || done ? undefined : { scale: [0.7, 1.15, 0.7] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="relative text-4xl" aria-hidden="true">
          {done ? "🙏" : "🕯️"}
        </span>
      </div>
      <p className="mt-4 font-display text-xl font-semibold text-white">{done ? "Gracias por detenerte" : "Una pausa"}</p>
      <p className="mt-1 max-w-sm text-sm text-white/70">
        {done ? "Sigue leyendo con el corazón abierto." : "Respira hondo tres veces, siguiendo el círculo, y deja que la Palabra te hable."}
      </p>
      {!done && (
        <button
          type="button"
          onClick={() => setDone(true)}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-semibold text-white shadow-[0_3px_0_rgba(0,0,0,0.3)] active:translate-y-0.5"
        >
          Listo 🙏
        </button>
      )}
    </motion.div>
  );
}
