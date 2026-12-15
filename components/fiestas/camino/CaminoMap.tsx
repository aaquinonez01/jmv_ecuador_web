"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Crosshair, Footprints, Lock, Clock, Star } from "lucide-react";
import { isBigDay, progressOf, stageOf, stagesOf, type NodeState } from "@/lib/fiestas/camino";
import type { FiestaMe, FiestaPublic } from "@/lib/fiestas/types";
import { cn } from "@/lib/utils";

// Mapa del camino, como en los juegos: se sube desde la Puerta de Ceniza (abajo) hasta
// Jerusalén (arriba). Cada zona tiene su color; cada día es un nivel con 3 estrellas
// (conocer, orar, actuar). El mapa tiene su propio scroll y se centra en el día que toca.

type Day = FiestaPublic["days"][number];

const BASE_STEP = 136; // distancia vertical entre niveles
const BASE_SIGN = 190; // espacio del cartel al entrar en una zona
const TOP = 150; // la meta: la puerta de la Semana Santa
const BOTTOM = 110; // la salida

interface Placed {
  d: Day;
  i: number;
  x: number; // 0-100 (% del ancho)
  y: number; // px desde arriba
}

/**
 * Posiciones: de abajo hacia arriba, serpenteando de lado a lado.
 * `k`: escala según el ancho del mapa (en pantallas grandes todo crece en proporción).
 */
function layout(days: Day[], k = 1) {
  const STEP = BASE_STEP * k;
  const SIGN = BASE_SIGN * k;
  const groups = stagesOf(days);
  let fromBottom = BOTTOM * k;
  const placed: Placed[] = [];
  const signs: { y: number; group: (typeof groups)[number] }[] = [];
  const bands: { from: number; to: number; group: (typeof groups)[number] }[] = [];
  let i = 0;
  for (const g of groups) {
    const start = fromBottom;
    fromBottom += SIGN;
    // El cartel va cerca del último nivel de la zona anterior, para no tapar el primero de esta
    signs.push({ y: fromBottom - SIGN + 40 * k, group: g });
    for (const d of g.days) {
      placed.push({ d, i, // Redondeado: el servidor y el navegador deben dar el mismo número (hidratación)
      x: Math.round((50 + 30 * Math.sin(i * 0.82 + 0.4)) * 100) / 100,
      y: fromBottom });
      fromBottom += STEP;
      i++;
    }
    bands.push({ from: start, to: fromBottom, group: g });
  }
  const height = Math.round(fromBottom + TOP * k);
  const flip = (y: number) => height - y;
  return {
    height,
    placed: placed.map((p) => ({ ...p, y: flip(p.y) })),
    signs: signs.map((s) => ({ ...s, y: flip(s.y) })),
    bands: bands.map((b) => ({ ...b, top: flip(b.to), bottom: flip(b.from) })),
  };
}

export default function CaminoMap({
  fiesta,
  me,
  isAdmin,
  onBlocked,
}: {
  fiesta: FiestaPublic;
  me: FiestaMe | null;
  isAdmin: boolean;
  /** Toca un día cerrado: el motivo para mostrarlo */
  onBlocked: (message: string) => void;
}) {
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  // Escala: 1 en el celular; crece con el ancho del mapa (hasta 1.6 en una computadora)
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const measure = () => setK(Math.round(Math.min(1.6, Math.max(1, el.clientWidth / 420)) * 20) / 20);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { height, placed, signs, bands } = useMemo(() => layout(fiesta.days, k), [fiesta.days, k]);
  const progress = useMemo(() => progressOf(fiesta, me, isAdmin), [fiesta, me, isAdmin]);
  const stars = useMemo(() => new Map(me?.days.map((d) => [d.dayNumber, d]) ?? []), [me]);

  // Dónde está la persona: el día que toca o, si no, el último que completó (o la salida)
  const here =
    placed.find((p) => p.d === progress.current) ??
    [...placed].reverse().find((p) => progress.done.has(p.d.dayNumber)) ??
    placed.find((p) => p.d.isToday) ??
    placed[0];

  const [showJump, setShowJump] = useState(false);
  const center = (smooth: boolean) => {
    const el = scroller.current;
    if (!el || !here) return;
    el.scrollTo({ top: here.y - el.clientHeight / 2, behavior: smooth && !reduce ? "smooth" : "auto" });
  };
  useEffect(() => {
    center(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [here?.d.dayNumber, height, k]);

  // Fondo: un degradado continuo de zona en zona (de abajo hacia arriba)
  const background = useMemo(() => {
    const stops = bands
      .slice()
      .reverse()
      // Cada zona se funde con la siguiente en 70 px (sin cortes secos)
      .flatMap((b) => [`${b.group.stage.to} ${b.top + 70}px`, `${b.group.stage.from} ${b.bottom - 20}px`]);
    return `linear-gradient(to bottom, #f2e3c6 0px, ${stops.join(", ")}, #2b2d36 ${height}px)`;
  }, [bands, height]);

  return (
    <div className="relative">
      <div
        ref={scroller}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (!here) return;
          const mid = el.scrollTop + el.clientHeight / 2;
          setShowJump(Math.abs(mid - here.y) > el.clientHeight * 0.6);
        }}
        className="relative h-[min(85vh,1100px)] overflow-y-auto overscroll-contain rounded-[2rem] border border-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] [scrollbar-width:thin]"
        aria-label="Mapa del camino"
      >
        <div className="relative mx-auto w-full" style={{ height, background }}>
          {/* Carteles de cada zona */}
          {signs.map(({ y, group }) => (
            <div
              key={group.stage.id + y}
              className="absolute inset-x-0 z-10 flex justify-center px-4"
              style={{ top: y - 44 * k }}
            >
              <div
                className="rounded-2xl border-2 px-4 py-2 text-center shadow-[0_5px_0_rgba(0,0,0,0.28)]"
                style={{ background: "#7a4b22", borderColor: "#4e2d10", color: "#fff6e3", transform: `scale(${Math.min(k, 1.3)})` }}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-80">
                  {group.stage.emoji} Días {group.days[0].dayNumber}–{group.days.at(-1)!.dayNumber}
                </p>
                <p className="font-display text-lg font-semibold leading-tight">{group.stage.name}</p>
                {group.stage.motto && <p className="text-xs italic opacity-85">«{group.stage.motto}»</p>}
              </div>
            </div>
          ))}

          {/* El camino */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox={`0 0 100 ${height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {placed.slice(1).map((p, k) => {
              const a = placed[k];
              const mid = (a.y + p.y) / 2;
              const d = `M ${a.x} ${a.y} C ${a.x} ${mid}, ${p.x} ${mid}, ${p.x} ${p.y}`;
              const walked = progress.done.has(a.d.dayNumber);
              return (
                <g key={p.d.dayNumber}>
                  <path d={d} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth={30} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
                  <path
                    d={d}
                    fill="none"
                    stroke={walked ? "#f5c867" : "rgba(255,255,255,0.75)"}
                    strokeWidth={22}
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={walked ? "#c98a12" : "rgba(0,0,0,0.18)"}
                    strokeWidth={3}
                    strokeDasharray="2 12"
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
          </svg>

          {/* Decoraciones a los lados del camino */}
          {placed.map((p) => {
            const decor = stageOf(p.d.stage).decor;
            const left = p.x > 50 ? p.x - 34 : p.x + 34;
            return (
              <span
                key={`decor-${p.d.dayNumber}`}
                aria-hidden="true"
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 select-none drop-shadow-[0_3px_2px_rgba(0,0,0,0.25)]"
                style={{ left: `${left}%`, top: p.y + (p.i % 2 ? 18 : -14) * k, fontSize: (26 + (p.i % 3) * 6) * k }}
              >
                {decor[p.i % decor.length]}
              </span>
            );
          })}

          {/* Salida */}
          <div className="absolute inset-x-0 flex justify-center" style={{ top: height - 70 }}>
            <span className="rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]" style={{ background: "rgba(0,0,0,0.4)", color: "#fff" }}>
              👣 Aquí empieza tu camino
            </span>
          </div>

          {/* Meta: la puerta de la Semana Santa */}
          <div className="absolute inset-x-0 top-4 flex justify-center px-4">
            <div className="rounded-3xl border-2 border-[#9a6504] bg-gradient-to-b from-[#fff3c4] to-[#f5c867] px-5 py-3 text-center text-[#3b2600] shadow-[0_6px_0_#9a6504]">
              <p className="text-2xl" aria-hidden="true">
                🏛️ 🌴 ✝️
              </p>
              <p className="font-display text-lg font-semibold leading-tight">La Semana Santa te espera</p>
              <p className="text-xs">Jueves · Viernes · Sábado Santo · ¡Pascua!</p>
            </div>
          </div>

          {/* Niveles */}
          {placed.map((p) => (
            <Node
              key={p.d.dayNumber}
              p={p}
              slug={fiesta.slug}
              state={progress.state(p.d)}
              why={progress.why(p.d)}
              stars={stars.get(p.d.dayNumber)}
              onBlocked={onBlocked}
              reduce={Boolean(reduce)}
              k={k}
            />
          ))}

          {/* Tú estás aquí */}
          {me && here && (
            <motion.div
              className="pointer-events-none absolute z-30 -translate-x-1/2"
              // Al lado del nivel (no encima, para no tapar el de arriba)
              style={{
                left: `calc(${here.x}% + ${(here.x > 50 ? -1 : 1) * (isBigDay(here.d.dayType) ? 78 : 68) * k}px)`,
                top: here.y - 52 * k,
                scale: k,
              }}
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border-[3px] border-white bg-[#0f2547] text-sm font-bold text-white shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
                {me.user.name.charAt(0).toUpperCase()}
              </span>
              <span className="mx-auto -mt-1 block h-0 w-0 border-x-[7px] border-t-[9px] border-x-transparent border-t-white" />
            </motion.div>
          )}
        </div>
      </div>

      {showJump && here && (
        <button
          type="button"
          onClick={() => center(true)}
          className="absolute bottom-4 right-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-[#0f2547] shadow-[0_4px_0_rgba(0,0,0,0.3)] active:translate-y-0.5"
        >
          <Crosshair className="h-4 w-4" aria-hidden="true" /> Ir a mi día
        </button>
      )}
    </div>
  );
}

function Node({
  p,
  slug,
  state,
  why,
  stars,
  onBlocked,
  reduce,
  k,
}: {
  k: number;
  p: Placed;
  slug: string;
  state: NodeState;
  why: string | null;
  stars?: FiestaMe["days"][number];
  onBlocked: (message: string) => void;
  reduce: boolean;
}) {
  const { d } = p;
  const big = isBigDay(d.dayType);
  const size = big ? 84 : 66;
  const closed = state === "locked" || state === "blocked" || state === "soon";
  const icon = d.pieceIcon && big ? d.pieceIcon : null;

  const face = cn(
    "relative grid place-items-center rounded-[22px] border-[3px] font-display font-bold transition",
    state === "done" && "border-[#fff3c4] bg-gradient-to-b from-[#ffd36e] to-[#f0a81f] text-[#3b2600] shadow-[0_6px_0_#9a6504]",
    state === "current" && "border-white bg-gradient-to-b from-[#ff6b6b] to-[#d3302f] text-white shadow-[0_6px_0_#8f1f1e]",
    state === "open" && "border-white bg-gradient-to-b from-[#ffffff] to-[#dfe7f3] text-[#0f2547] shadow-[0_6px_0_#8a97ab]",
    closed && "border-white/60 bg-gradient-to-b from-[#c4c9d2] to-[#9aa1ad] text-[#4b5260] shadow-[0_6px_0_#5f6672]",
    !closed && "active:translate-y-1 active:shadow-none",
  );

  const inner = (
    <span className="flex flex-col items-center" style={{ transform: `scale(${k})` }}>
      {/* Las 3 estrellas: conocer, orar, actuar */}
      <span className="mb-1 flex items-end gap-0.5" aria-hidden={closed}>
        {[stars?.answered, stars?.prayerDone, stars?.purposeDone].map((on, k) => (
          <Star
            key={k}
            className={cn(k === 1 ? "h-5 w-5 -translate-y-1" : "h-4 w-4", on ? "fill-[#ffd36e] text-[#9a6504]" : "fill-black/20 text-black/25")}
            strokeWidth={1.5}
          />
        ))}
      </span>
      <motion.span
        className={face}
        style={{ width: size, height: size, fontSize: big ? 30 : 24 }}
        animate={state === "current" && !reduce ? { scale: [1, 1.07, 1] } : undefined}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        {state === "current" && <span aria-hidden="true" className="absolute -inset-2 animate-ping rounded-[26px] border-4 border-white/70" />}
        {icon ? (
          <span className={cn(closed && "opacity-60 grayscale")}>{icon}</span>
        ) : state === "done" ? (
          <span className="flex flex-col items-center leading-none">
            <Check className="h-6 w-6" strokeWidth={3.5} aria-hidden="true" />
            <span className="text-xs">{d.dayNumber}</span>
          </span>
        ) : state === "locked" ? (
          <Lock className="h-6 w-6" aria-hidden="true" />
        ) : state === "blocked" ? (
          <Footprints className="h-6 w-6" aria-hidden="true" />
        ) : state === "soon" ? (
          <Clock className="h-6 w-6" aria-hidden="true" />
        ) : (
          d.dayNumber
        )}
        {d.isToday && (
          <span className="absolute -right-3 -top-3 rounded-full bg-[#0f2547] px-2 py-0.5 text-[10px] font-bold uppercase text-white shadow">Hoy</span>
        )}
      </motion.span>
      <span
        className="mt-2 max-w-[130px] truncate rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow"
        style={big ? { background: "#0f2547", color: "#ffe7a3" } : { background: "rgba(0,0,0,0.45)", color: "#ffffff" }}
      >
        {big ? d.label : `Día ${d.dayNumber}`}
        {state === "locked" && ` · ${d.date.slice(8, 10)}/${d.date.slice(5, 7)}`}
      </span>
    </span>
  );

  const style = { left: `${p.x}%`, top: p.y } as const;
  const label = `${d.label}${d.title ? `: ${d.title}` : ""}${why ? `. ${why}` : ""}`;

  if (why)
    return (
      <button
        type="button"
        aria-label={label}
        onClick={() => onBlocked(why)}
        className="absolute z-20 -translate-x-1/2 -translate-y-[62%]"
        style={style}
      >
        {inner}
      </button>
    );
  return (
    <Link href={`/fiestas/${slug}/dia/${d.dayNumber}`} aria-label={label} className="absolute z-20 -translate-x-1/2 -translate-y-[62%]" style={style}>
      {inner}
    </Link>
  );
}
