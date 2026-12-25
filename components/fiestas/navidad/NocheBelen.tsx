"use client";
// «La Noche de Belén»: el recorrido del 25 de diciembre, a pantalla completa.
// 1. Abres el último regalo (el dorado)       5. Dejas tu regalo para el Niño
// 2. Enciendes la estrella sobre tu pesebre    6. Tu regalo se vuelve estrella en el cielo de Belén
//    y recorres la enseñanza del día en escenas (magos, octava, pastores, 9 verbos, compromiso)
// 3. Un momento frente al pesebre (vela)       7. Tu Palabra para el 2027 y tu postal
// 4. Las preguntas del día
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2, PenLine, Share2, Volume2, VolumeX, X } from "lucide-react";
import StarField from "@/components/calendario/StarField";
import {
  errorMessage,
  getGifts,
  getMyGift,
  giveGift,
  type GiftsSky,
  type GiftStar,
  type MyGift,
} from "@/lib/fiestas/api";
import { makeShareCard, shareCard } from "@/lib/fiestas/share-card";
import type { DayResult, FiestaDayContent, FiestaMe } from "@/lib/fiestas/types";
import { cn } from "@/lib/utils";
import FeastQuiz from "../FeastQuiz";
import { Confetti, FiestaButton } from "../ui";
import { NueveVerbos, Octava, Pastores, SeguirEstrella, UnCompromiso } from "./EnsenanzaNavidad";
import { GOLD_WRAP, RegaloCerrado } from "./Regalo";

type Screen = "abrir" | "estrella" | "magos" | "octava" | "pastores" | "verbos" | "compromiso" | "vela" | "quiz" | "regalo" | "cielo" | "postal";

/** Palabras para llevar al año nuevo (una sale al azar) */
const VERSES = [
  { text: "Para Dios nada es imposible.", ref: "Lc 1,37" },
  { text: "No temas, porque yo estoy contigo.", ref: "Is 41,10" },
  { text: "Yo estoy con ustedes todos los días, hasta el fin del mundo.", ref: "Mt 28,20" },
  { text: "Todo lo puedo en aquel que me fortalece.", ref: "Flp 4,13" },
  { text: "El Señor es mi pastor, nada me falta.", ref: "Sal 23,1" },
  { text: "Ámense unos a otros como yo los he amado.", ref: "Jn 15,12" },
  { text: "Yo soy la luz del mundo; el que me sigue no caminará en tinieblas.", ref: "Jn 8,12" },
  { text: "Lo que hicieron con uno de estos hermanos míos más pequeños, lo hicieron conmigo.", ref: "Mt 25,40" },
  { text: "Hagan lo que él les diga.", ref: "Jn 2,5" },
  { text: "Vengan a mí todos los que están cansados y agobiados, y yo los aliviaré.", ref: "Mt 11,28" },
  { text: "Alégrense siempre en el Señor.", ref: "Flp 4,4" },
  { text: "Mira que hago nuevas todas las cosas.", ref: "Ap 21,5" },
  { text: "Felices los que trabajan por la paz.", ref: "Mt 5,9" },
  { text: "El amor es paciente, es servicial.", ref: "1 Cor 13,4" },
];

const CANDLE_SECONDS = 36;
const CANDLE_LINES = [
  "Respira despacio…",
  "Mira el pesebre: Dios se hizo pequeño por ti.",
  "Cuéntale al Niño lo que llevas en el corazón.",
  "Jesús, quédate conmigo y con mi familia. Amén.",
];

/** Número estable a partir de un texto (para ubicar cada estrella siempre en el mismo lugar) */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967295;
}

/** Estrella dorada de cinco puntas */
function GoldStar({ className, glow = true }: { className?: string; glow?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="gs-fill" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fffbe6" />
          <stop offset="55%" stopColor="#ffd36e" />
          <stop offset="100%" stopColor="#e09a12" />
        </radialGradient>
      </defs>
      {glow && <circle cx="50" cy="52" r="46" fill="#ffd36e" opacity="0.25" />}
      <polygon
        points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38"
        fill="url(#gs-fill)"
        stroke="#fff3c4"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** El pesebre de la persona: la base y las figuras que ganó, en capas de 400×400 */
function Pesebre({ base, layers, className = "", children }: { base: string | null; layers: string[]; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("relative aspect-square w-full", className)}>
      {base && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={base} alt="" className="absolute inset-0 h-full w-full" />
      )}
      {layers.map((l) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={l} src={l} alt="" className="absolute inset-0 h-full w-full" />
      ))}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. El último regalo                                                   */
/* ------------------------------------------------------------------ */

function AbrirRegalo({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return (
    <div className="flex flex-col items-center">
      <p className="mb-6 rounded-full border border-[#f5b83d]/45 bg-[#f5b83d]/12 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.18em] text-[#f5c867]">
        25 de diciembre
      </p>
      <div className="relative grid h-72 w-72 place-items-center">
        <AnimatePresence>
          {open && (
            <motion.div
              key="luz"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9 }}
              className="fiesta-rays absolute -inset-24 [background:repeating-conic-gradient(from_0deg,rgba(255,211,110,0.35)_0deg_5deg,transparent_5deg_15deg)] [mask-image:radial-gradient(circle,black_25%,transparent_68%)]"
            />
          )}
        </AnimatePresence>
        {!open ? (
          <motion.button
            type="button"
            onClick={onOpen}
            whileTap={{ scale: 0.92 }}
            className="relative w-52"
            aria-label="Abrir el último regalo"
          >
            <RegaloCerrado wrap={GOLD_WRAP} label="25" shake star />
          </motion.button>
        ) : (
          <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 160, damping: 12 }} className="relative">
            <GoldStar className="h-44 w-44 drop-shadow-[0_0_40px_rgba(255,211,110,0.9)]" />
          </motion.div>
        )}
      </div>
      {!open ? (
        <>
          <h2 className="font-display mt-6 text-4xl font-semibold leading-tight sm:text-5xl">El último regalo</h2>
          <p className="mt-3 text-lg text-white/80">Toca el regalo dorado para abrirlo 👆</p>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h2
            className="font-display mt-6 bg-gradient-to-b from-[#fff3c4] via-[#f5c867] to-[#e0a11c] bg-clip-text text-5xl font-semibold leading-tight sm:text-6xl"
            style={{ color: "transparent" }}
          >
            ¡Feliz Navidad!
          </h2>
          <p className="font-display mx-auto mt-4 max-w-md text-2xl italic leading-snug">«Hoy les ha nacido un Salvador, que es el Mesías, el Señor»</p>
          <p className="mt-2 text-sm font-semibold text-[#f5c867]">Lc 2,11</p>
          <p className="mx-auto mt-5 max-w-sm text-white/75">Dentro venía la estrella de Belén. Vamos a encenderla sobre tu pesebre.</p>
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Enciende la estrella                                               */
/* ------------------------------------------------------------------ */

function EncenderEstrella({
  base,
  layers,
  starLayer,
  placed,
  onPlace,
}: {
  base: string | null;
  layers: string[];
  starLayer: string;
  placed: boolean;
  onPlace: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [near, setNear] = useState(false);

  /** ¿La estrella está cerca del cielo, sobre el establo? (arriba al centro) */
  const isNear = (x: number, y: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return false;
    const tx = r.left + r.width * 0.5;
    const ty = r.top + r.height * 0.15;
    return Math.hypot(x - tx, y - ty) < r.width * 0.24;
  };

  return (
    <div className="w-full">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f5c867]">La estrella de Belén</p>
      <h2 className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
        {placed ? "¡Gloria a Dios en el cielo!" : "Enciende la estrella"}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-white/75">
        {placed ? "Y en la tierra, paz a los que ama el Señor (Lc 2,14)." : "Arrástrala con el dedo hasta el cielo, sobre tu pesebre."}
      </p>

      <div ref={box} className="relative mx-auto mt-6 w-full max-w-[380px] select-none">
        <motion.div
          className="overflow-hidden rounded-[2rem] border-2 border-white/15 bg-[radial-gradient(circle_at_50%_25%,#2b4f8f,#0b1733_70%)]"
          animate={{ filter: placed ? "brightness(1.08) saturate(1.1)" : "brightness(0.55) saturate(0.7)" }}
          transition={{ duration: 1.6 }}
        >
          <Pesebre base={base} layers={layers}>
            <AnimatePresence>
              {placed && (
                <motion.div key="estrella" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="absolute inset-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={starLayer} alt="" className="absolute inset-0 h-full w-full" />
                  <div aria-hidden="true" className="absolute left-1/2 top-[15%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd36e]/50 blur-3xl" />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-[15%] h-[140%] w-[30%] -translate-x-1/2 bg-gradient-to-b from-[#ffe7a3]/45 to-transparent [clip-path:polygon(45%_0,55%_0,100%_100%,0_100%)]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </Pesebre>
        </motion.div>

        {/* Dónde va la estrella */}
        {!placed && (
          <motion.span
            aria-hidden="true"
            className={cn(
              "absolute left-1/2 top-[15%] grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-dashed",
              near ? "border-[#ffd36e] bg-[#ffd36e]/20" : "border-white/45",
            )}
            animate={reduce ? undefined : { scale: [1, 1.1, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        )}

        {/* La estrella que se arrastra */}
        {!placed && (
          <motion.div
            drag
            dragSnapToOrigin
            dragMomentum={false}
            dragElastic={0.2}
            onDrag={(_, i) => setNear(isNear(i.point.x - window.scrollX, i.point.y - window.scrollY))}
            onDragEnd={(_, i) => {
              setNear(false);
              if (isNear(i.point.x - window.scrollX, i.point.y - window.scrollY)) onPlace();
            }}
            whileDrag={{ scale: 1.25 }}
            className="absolute -bottom-10 left-1/2 z-20 -ml-11 h-22 w-22 cursor-grab touch-none active:cursor-grabbing"
            style={{ width: 88, height: 88 }}
          >
            <motion.div animate={reduce ? undefined : { y: [0, -8, 0], rotate: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
              <GoldStar className="h-full w-full drop-shadow-[0_0_24px_rgba(255,211,110,0.95)]" />
            </motion.div>
          </motion.div>
        )}
      </div>

      {!placed && (
        <div className="mt-14 flex flex-col items-center gap-1">
          <p className="text-sm font-semibold text-[#ffe7a3]">☝️ Arrastra la estrella hacia arriba</p>
          <button type="button" onClick={onPlace} className="min-h-11 px-3 text-sm text-white/60 underline underline-offset-4">
            o toca aquí para ponerla
          </button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Un momento frente al pesebre                                       */
/* ------------------------------------------------------------------ */

function Vela({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const audio = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [sec, setSec] = useState(0);
  const finished = sec >= CANDLE_SECONDS;

  useEffect(() => {
    const a = new Audio("/fiestas/navidad/noche-de-paz.mp3");
    a.volume = 0.7;
    audio.current = a;
    void a.play().catch(() => setMuted(true));
    const t = setInterval(() => setSec((s) => Math.min(CANDLE_SECONDS, s + 1)), 1000);
    return () => {
      clearInterval(t);
      a.pause();
    };
  }, []);

  useEffect(() => {
    if (finished) onDone();
  }, [finished, onDone]);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (muted) {
      void a.play().catch(() => undefined);
      setMuted(false);
    } else {
      a.pause();
      setMuted(true);
    }
  };

  const line = CANDLE_LINES[Math.min(CANDLE_LINES.length - 1, Math.floor((sec / CANDLE_SECONDS) * CANDLE_LINES.length))];
  const R = 112;
  const C = 2 * Math.PI * R;

  return (
    <div className="flex w-full flex-col items-center">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f5c867]">Un momento frente al pesebre</p>
      <div className="relative mt-6 grid h-64 w-64 place-items-center">
        <svg viewBox="0 0 240 240" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="120" cy="120" r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
          <circle
            cx="120"
            cy="120"
            r={R}
            fill="none"
            stroke="#ffd36e"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - sec / CANDLE_SECONDS)}
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div aria-hidden="true" className="absolute h-40 w-40 rounded-full bg-[#ffb347]/30 blur-3xl" />
        {/* La vela */}
        <svg viewBox="0 0 100 160" className="relative h-44 w-auto" aria-hidden="true">
          <defs>
            <linearGradient id="vela-cera" x1="0" x2="1">
              <stop offset="0%" stopColor="#f4e6d0" />
              <stop offset="50%" stopColor="#fffaf0" />
              <stop offset="100%" stopColor="#e6d3b5" />
            </linearGradient>
            <radialGradient id="vela-llama" cx="50%" cy="70%" r="60%">
              <stop offset="0%" stopColor="#fffbe6" />
              <stop offset="45%" stopColor="#ffd36e" />
              <stop offset="100%" stopColor="#ff8a1f" />
            </radialGradient>
          </defs>
          <rect x="32" y="62" width="36" height="92" rx="6" fill="url(#vela-cera)" />
          <path d="M32 70 q6 8 0 16" stroke="#fffaf0" strokeWidth="5" fill="none" />
          <rect x="49" y="52" width="2.5" height="12" fill="#3b2600" />
          <motion.path
            d="M50 10 C62 28 62 42 50 54 C38 42 38 28 50 10 Z"
            fill="url(#vela-llama)"
            style={{ transformOrigin: "50px 54px" }}
            animate={reduce ? undefined : { scaleY: [1, 1.12, 0.94, 1.06, 1], skewX: [0, 3, -3, 2, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        </svg>
      </div>
      <div className="mt-4 min-h-20">
        <AnimatePresence mode="wait">
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.8 }}
            className="font-display mx-auto max-w-sm text-2xl italic leading-snug"
          >
            {line}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={muted ? "Poner música" : "Silenciar música"}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10"
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
        <span className="text-sm text-white/60">🎶 Noche de paz</span>
      </div>
      {!finished && (
        <button type="button" onClick={() => setSec(CANDLE_SECONDS)} className="mt-3 min-h-11 px-3 text-sm text-white/55 underline underline-offset-4">
          Amén, seguir
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Mi regalo para el Niño                                             */
/* ------------------------------------------------------------------ */

function RegaloNino({
  slug,
  presets,
  mine,
  loggedIn,
  onNeedAuth,
  onGiven,
}: {
  slug: string;
  presets: GiftsSky["presets"];
  mine: MyGift | null;
  loggedIn: boolean;
  onNeedAuth: () => void;
  onGiven: (g: MyGift, points: number) => void;
}) {
  const [editing, setEditing] = useState(!mine);
  const [pick, setPick] = useState<string | null>(mine?.presetId ?? null);
  const [writing, setWriting] = useState(Boolean(mine && !mine.presetId));
  const [text, setText] = useState(mine && !mine.presetId ? mine.text : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const ready = writing ? text.trim().length >= 3 : Boolean(pick);

  const send = async () => {
    if (!loggedIn) return onNeedAuth();
    setBusy(true);
    setError("");
    try {
      const r = await giveGift(slug, writing ? { text: text.trim() } : { presetId: pick! });
      setEditing(false);
      onGiven(r.gift, r.points);
    } catch (e) {
      setError(errorMessage(e, "No se pudo guardar tu regalo. Inténtalo de nuevo."));
    } finally {
      setBusy(false);
    }
  };

  if (mine && !editing) {
    const emoji = presets.find((p) => p.id === mine.presetId)?.emoji ?? "🎁";
    return (
      <div className="w-full">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f5c867]">Tu regalo para el Niño</p>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mx-auto mt-6 max-w-sm rounded-[2rem] border-2 border-[#ffd36e]/60 bg-gradient-to-br from-[#ffd36e]/20 to-transparent p-6 shadow-[0_0_40px_-10px_rgba(255,211,110,0.7)]"
        >
          <p className="text-5xl" aria-hidden="true">{emoji}</p>
          <p className="font-display mt-3 text-2xl font-semibold leading-snug">{mine.text}</p>
          <p className="mt-4 text-sm text-[#ffe7a3]">
            {mine.status === "approved"
              ? "✨ Ya brilla como tu estrella en el cielo de Belén"
              : mine.status === "pending"
                ? "✨ Lo escribiste con tus palabras: un coordinador lo revisa y enseguida sube al cielo"
                : "Este regalo no se publicó. Puedes elegir otro."}
          </p>
        </motion.div>
        <button type="button" onClick={() => setEditing(true)} className="mt-4 min-h-11 px-3 text-sm text-white/60 underline underline-offset-4">
          Cambiar mi regalo
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f5c867]">Los magos trajeron oro, incienso y mirra</p>
      <h2 className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl">¿Qué le regalas al Niño este año?</h2>
      <p className="mx-auto mt-2 max-w-md text-white/75">Elige uno o escríbelo con tus palabras. Tu regalo será tu estrella en el cielo de Belén.</p>

      <div className="mt-6 grid gap-2.5 text-left sm:grid-cols-2">
        {presets.map((p) => {
          const on = !writing && pick === p.id;
          return (
            <motion.button
              key={p.id}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setWriting(false);
                setPick(p.id);
              }}
              aria-pressed={on}
              className={cn(
                "flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-2.5 text-left font-medium transition",
                on
                  ? "border-[#ffd36e] bg-[#ffd36e] text-[#3b2600] shadow-[0_4px_0_#9a6504]"
                  : "border-white/20 bg-white/[0.07] text-white shadow-[0_3px_0_rgba(0,0,0,0.3)] hover:bg-white/12",
              )}
            >
              <span className="text-2xl" aria-hidden="true">{p.emoji}</span>
              <span className="flex-1 leading-snug">{p.text}</span>
              {on && <Check className="h-5 w-5 shrink-0" strokeWidth={3} />}
            </motion.button>
          );
        })}
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => setWriting(true)}
          aria-pressed={writing}
          className={cn(
            "flex min-h-14 items-center gap-3 rounded-2xl border border-dashed px-4 py-2.5 font-semibold sm:col-span-2",
            writing ? "border-[#ffd36e] bg-[#ffd36e]/15 text-[#ffe7a3]" : "border-white/35 text-white/85",
          )}
        >
          <PenLine className="h-5 w-5" aria-hidden="true" /> Escribe el tuyo
        </motion.button>
      </div>

      <AnimatePresence>
        {writing && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <label className="mt-4 block text-left">
              <span className="text-sm text-white/70">Niño Jesús, este año te regalo…</span>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, 120))}
                rows={2}
                autoFocus
                placeholder="Ej.: acompañar a mi vecina que vive sola"
                className="mt-1.5 w-full resize-none rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/40 focus:border-[#ffd36e] focus:outline-none"
              />
              <span className="mt-1 flex justify-between text-xs text-white/50">
                <span>Lo revisa un coordinador antes de subir al cielo ✨</span>
                <span>{text.length}/120</span>
              </span>
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p role="alert" className="mt-4 rounded-2xl bg-[#d3302f]/25 px-4 py-3 text-sm">
          {error}
        </p>
      )}
      <FiestaButton tone="gold" className="mt-6 px-8 text-lg" onClick={send} disabled={busy || (loggedIn && !ready)}>
        {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <span aria-hidden="true">🎁</span>}
        {loggedIn ? "Dejar mi regalo" : "Entra para dejar tu regalo"}
      </FiestaButton>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. El cielo de Belén                                                  */
/* ------------------------------------------------------------------ */

/** Silueta de Belén al pie del cielo */
function Belen() {
  return (
    <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[22%] w-full" aria-hidden="true">
      <path
        d="M0 90 V62 h28 v-14 h22 v14 h14 V40 q12 -16 24 0 v50 h6 V56 h30 v-10 h18 v44 h8 V30 l18 -14 l18 14 v60 h10 V58 h26 v-16 q14 -14 28 0 v48 h8 V50 h34 v40 h6 V64 h24 v-12 h20 v38 h10 V56 h24 V90 Z"
        fill="#050b1a"
      />
      {[[93, 58], [150, 68], [181, 48], [262, 64], [300, 70], [348, 72]].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="5" height="7" fill="#ffd36e" opacity="0.8" />
      ))}
    </svg>
  );
}

function CieloBelen({
  sky,
  mine,
  myId,
  myName,
  myComunidad,
}: {
  sky: GiftsSky | null;
  mine: MyGift | null;
  myId: string | null;
  myName: string | null;
  myComunidad: string | null;
}) {
  const [sel, setSel] = useState<GiftStar | "mine" | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // Mi estrella se dibuja aparte (grande y con «Tú»)
  const stars = useMemo(() => (sky?.stars ?? []).filter((s) => s.id !== myId), [sky, myId]);
  useEffect(() => {
    if (sel) cardRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [sel]);
  const myEmoji = sky?.presets.find((p) => p.id === mine?.presetId)?.emoji ?? "🎁";
  const placed = useMemo(
    () =>
      stars.map((s) => {
        const a = hash(s.id);
        const b = hash(s.id + "y");
        return { s, x: 4 + a * 92, y: 4 + b * 66, size: 6 + hash(s.id + "s") * 8, delay: a * 4 };
      }),
    [stars],
  );
  const showMine = mine && mine.status !== "rejected";

  const card =
    sel === "mine" && mine
      ? { emoji: myEmoji, text: mine.text, who: `${myName ?? "Tú"}${myComunidad ? ` · ${myComunidad}` : ""}`, pending: mine.status === "pending" }
      : sel && sel !== "mine"
        ? { emoji: sel.emoji, text: sel.text, who: `${sel.name}${sel.comunidad ? ` · ${sel.comunidad}` : ""}`, pending: false }
        : null;

  return (
    <div className="w-full">
      <style>{`@keyframes belen-tw{0%,100%{opacity:.45;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}`}</style>
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f5c867]">JMV Ecuador, esta Navidad</p>
      <h2 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">El cielo de Belén</h2>
      <p className="mx-auto mt-2 max-w-md text-white/75">Cada estrella es un regalo para el Niño. Toca una para ver cuál es.</p>

      <div className="relative mx-auto mt-6 aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-[linear-gradient(180deg,#050b1a_0%,#0f2547_60%,#1d3c70_100%)] sm:aspect-[4/3]">
        {placed.map(({ s, x, y, size, delay }) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSel(s)}
            aria-label={`Regalo de ${s.name}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 p-2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span
              className="block rounded-full bg-[#fff6d6] shadow-[0_0_10px_3px_rgba(255,224,140,0.7)]"
              style={{ width: size, height: size, animation: `belen-tw ${2.4 + delay / 2}s ease-in-out ${delay}s infinite` }}
            />
          </button>
        ))}
        {showMine && (
          <motion.button
            type="button"
            onClick={() => setSel("mine")}
            initial={{ y: 260, scale: 0.4, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="absolute left-1/2 top-[22%] -ml-8 flex w-16 flex-col items-center"
            aria-label="Tu estrella"
          >
            <GoldStar className={cn("h-14 w-14", mine.status === "pending" ? "opacity-60" : "drop-shadow-[0_0_20px_rgba(255,211,110,0.95)]")} />
            <span className="-mt-1 rounded-full bg-[#ffd36e] px-2 py-0.5 text-[11px] font-bold text-[#3b2600]">{mine.status === "pending" ? "esperando ✨" : "Tú"}</span>
          </motion.button>
        )}
        <Belen />
        {!stars.length && !showMine && (
          <p className="absolute inset-x-6 top-1/3 text-white/70">Todavía no hay estrellas. ¡Deja tu regalo y enciende la primera!</p>
        )}
      </div>

      <div ref={cardRef} className="mx-auto mt-4 min-h-28 max-w-md scroll-mb-24">
        <AnimatePresence mode="wait">
          {card ? (
            <motion.div
              key={card.who + card.text}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-4 rounded-3xl border border-[#ffd36e]/40 bg-[#ffd36e]/10 p-5 text-left"
            >
              <span className="text-4xl" aria-hidden="true">{card.emoji}</span>
              <div>
                <p className="text-sm text-white/65">{card.who} le regaló al Niño:</p>
                <p className="font-display mt-1 text-xl font-semibold leading-snug">{card.text}</p>
                {card.pending && <p className="mt-1 text-xs text-[#ffe7a3]">Esperando la revisión de un coordinador</p>}
              </div>
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-6 text-sm text-white/55">
              ✨ Toca una estrella
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Tu Palabra para el 2027 y tu postal                                */
/* ------------------------------------------------------------------ */

function Palabra({ verse, onShare, sharing }: { verse: (typeof VERSES)[number]; onShare: () => void; sharing: boolean }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="w-full">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f5c867]">Para llevar al año nuevo</p>
      <h2 className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl">Tu Palabra para el 2027</h2>
      <button
        type="button"
        onClick={() => setFlipped(true)}
        className="relative mx-auto mt-6 block aspect-[3/4] w-64 [perspective:1200px]"
        aria-label={flipped ? `${verse.text} ${verse.ref}` : "Descubrir tu Palabra"}
      >
        <motion.div className="relative h-full w-full [transform-style:preserve-3d]" animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.8 }}>
          <div className="absolute inset-0 grid place-items-center rounded-[2rem] border-2 border-[#ffd36e]/70 bg-[repeating-linear-gradient(45deg,#9b2335_0_14px,#7a1a2a_14px_28px)] shadow-[0_10px_0_rgba(0,0,0,0.35)] [backface-visibility:hidden]">
            <div>
              <GoldStar className="mx-auto h-20 w-20" />
              <p className="mt-3 font-semibold text-white">Toca para descubrirla</p>
            </div>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] border-2 border-[#ffd36e] bg-[#fff8e6] p-6 text-[#3b2600] shadow-[0_0_50px_-6px_rgba(255,211,110,0.9)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-3xl" aria-hidden="true">📜</p>
            <p className="font-display mt-3 text-2xl font-semibold italic leading-snug">«{verse.text}»</p>
            <p className="mt-3 text-sm font-bold text-[#9b2335]">{verse.ref}</p>
          </div>
        </motion.div>
      </button>
      <AnimatePresence>
        {flipped && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-6">
            <p className="mx-auto max-w-sm text-white/75">Guárdala en el corazón y compártela con tu pesebre completo.</p>
            <FiestaButton tone="gold" className="mt-4 px-7" onClick={onShare} disabled={sharing}>
              {sharing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Share2 className="h-5 w-5" />}
              Compartir mi postal
            </FiestaButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* El recorrido                                                          */
/* ------------------------------------------------------------------ */

export default function NocheBelen({
  slug,
  fiestaTitle,
  dayNumber,
  questions,
  result,
  onAnswered,
  me,
  base,
  layers,
  starLayer,
  onClose,
  onNeedAuth,
}: {
  slug: string;
  fiestaTitle: string;
  dayNumber: number;
  questions: FiestaDayContent["questions"];
  result: DayResult | null;
  onAnswered: (r: DayResult) => void;
  me: FiestaMe | null;
  /** Imagen base del pesebre */
  base: string | null;
  /** Figuras ganadas (en orden de dibujo), sin la estrella */
  layers: string[];
  /** La capa de la estrella */
  starLayer: string;
  onClose: () => void;
  onNeedAuth: () => void;
}) {
  const screens = useMemo<Screen[]>(
    () => ["abrir", "estrella", "magos", "octava", "pastores", "verbos", "compromiso", "vela", ...(questions.length ? (["quiz"] as const) : []), "regalo", "cielo", "postal"],
    [questions.length],
  );
  const [step, setStep] = useState(0);
  const [opened, setOpened] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [prayed, setPrayed] = useState(false);
  /** Escenas de la enseñanza ya recorridas (para no repetirlas al volver atrás) */
  const [visto, setVisto] = useState<Set<Screen>>(() => new Set());
  const [compromiso, setCompromiso] = useState<number | null>(null);
  const [sky, setSky] = useState<GiftsSky | null>(null);
  const [mine, setMine] = useState<MyGift | null>(null);
  const [burst, setBurst] = useState(0);
  const [toast, setToast] = useState("");
  const [sharing, setSharing] = useState(false);
  const [verse] = useState(() => VERSES[Math.floor(Math.random() * VERSES.length)]);
  const screen = screens[step];
  const last = step === screens.length - 1;

  useEffect(() => {
    getGifts(slug).then(setSky).catch(() => undefined);
  }, [slug]);
  useEffect(() => {
    if (me) getMyGift(slug).then(setMine);
  }, [me, slug]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const go = useCallback((d: 1 | -1) => setStep((s) => Math.min(screens.length - 1, Math.max(0, s + d))), [screens.length]);

  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, []);

  const onPrayed = useCallback(() => setPrayed(true), []);
  const marcar = useCallback((sc: Screen) => {
    setVisto((v) => (v.has(sc) ? v : new Set(v).add(sc)));
    setBurst((b) => b + 1);
  }, []);
  const fin = useMemo(
    () => ({
      magos: () => marcar("magos"),
      octava: () => marcar("octava"),
      pastores: () => marcar("pastores"),
      verbos: () => marcar("verbos"),
    }),
    [marcar],
  );

  const share = async () => {
    setSharing(true);
    try {
      const blob = await makeShareCard({
        fiestaTitle,
        headline: "¡Feliz Navidad!",
        message: `«${verse.text}»`,
        piece: me?.user.name ?? "JMV Ecuador",
        earned: [],
        face: "front",
        progress: [verse.ref, "Mi Palabra para el 2027", me?.comunidad?.nombre].filter(Boolean).join(" · "),
        layers: { base, images: [...layers, starLayer] },
        footer: "JMV Ecuador",
        url: `${window.location.host}/fiestas/${slug}`,
      });
      const res = await shareCard(blob, "jmv-feliz-navidad.png");
      if (res === "downloaded") setToast("Postal descargada: súbela a tu estado ✨");
    } catch {
      setToast("No se pudo crear la postal.");
    } finally {
      setSharing(false);
    }
  };

  if (typeof document === "undefined") return null;

  const blocked =
    (screen === "abrir" && !opened) ||
    (screen === "estrella" && !placed) ||
    ((screen === "magos" || screen === "octava" || screen === "pastores" || screen === "verbos") && !visto.has(screen)) ||
    (screen === "compromiso" && compromiso === null) ||
    (screen === "quiz" && Boolean(me) && !result?.answered);
  const nextLabel: Record<Screen, string> = {
    abrir: "La estrella",
    estrella: "Seguir la estrella",
    magos: "¿Termina hoy?",
    octava: "Los pastores",
    pastores: "Los 9 verbos",
    verbos: "Mi compromiso",
    compromiso: "Orar un momento",
    vela: questions.length ? "Las preguntas" : "Mi regalo",
    quiz: "Mi regalo",
    regalo: "Ver el cielo",
    cielo: "Mi Palabra",
    postal: "",
  };

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="La Noche de Belén" className="fixed inset-0 z-[90] flex flex-col bg-[#070d1d] text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_0%,#2b4f8f_0%,#12244a_45%,#070d1d_100%)]" />
      <StarField count={120} seed={2512} className="h-full" />
      <Confetti burst={burst} />

      {/* Avance y cerrar */}
      <div className="relative z-10 flex items-center gap-3 px-4 pt-4 sm:px-6">
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {screens.map((_, i) => (
            <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-500", i <= step ? "bg-[#f5c867]" : "bg-white/20")} />
          ))}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Salir de la Noche de Belén"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 shadow-[0_3px_0_rgba(0,0,0,0.25)] transition hover:bg-white/20 active:translate-y-0.5"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Pantalla */}
      <div className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45 }}
            className="mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center px-6 py-8 text-center"
          >
            {screen === "abrir" && (
              <AbrirRegalo
                open={opened}
                onOpen={() => {
                  setOpened(true);
                  setBurst((b) => b + 1);
                }}
              />
            )}
            {screen === "estrella" && (
              <EncenderEstrella
                base={base}
                layers={layers}
                starLayer={starLayer}
                placed={placed}
                onPlace={() => {
                  setPlaced(true);
                  setBurst((b) => b + 1);
                }}
              />
            )}
            {screen === "magos" && <SeguirEstrella done={visto.has("magos")} onDone={fin.magos} />}
            {screen === "octava" && <Octava done={visto.has("octava")} onDone={fin.octava} />}
            {screen === "pastores" && <Pastores done={visto.has("pastores")} onDone={fin.pastores} />}
            {screen === "verbos" && <NueveVerbos done={visto.has("verbos")} onDone={fin.verbos} base={base} starLayer={starLayer} />}
            {screen === "compromiso" && (
              <UnCompromiso
                elegido={compromiso}
                onElegir={(i) => {
                  setCompromiso(i);
                  if (i !== null) setBurst((b) => b + 1);
                }}
              />
            )}
            {screen === "vela" && <Vela onDone={onPrayed} />}
            {screen === "quiz" && (
              <FeastQuiz
                slug={slug}
                dayNumber={dayNumber}
                questions={questions}
                result={result}
                loggedIn={Boolean(me)}
                onNeedAuth={onNeedAuth}
                onAnswered={(r) => {
                  onAnswered(r);
                  setBurst((b) => b + 1);
                }}
              />
            )}
            {screen === "regalo" && (
              <RegaloNino
                slug={slug}
                presets={sky?.presets ?? []}
                mine={mine}
                loggedIn={Boolean(me)}
                onNeedAuth={onNeedAuth}
                onGiven={(g, points) => {
                  setMine(g);
                  setBurst((b) => b + 1);
                  if (points) setToast(`+${points} puntos por tu regalo para el Niño 💛`);
                  getGifts(slug).then(setSky).catch(() => undefined);
                  setTimeout(() => setStep(screens.indexOf("cielo")), 1400);
                }}
              />
            )}
            {screen === "cielo" && (
              <CieloBelen sky={sky} mine={mine} myId={me?.user.id ?? null} myName={me?.user.name.split(/\s+/)[0] ?? null} myComunidad={me?.comunidad?.nombre ?? null} />
            )}
            {screen === "postal" && (
              <>
                <Palabra verse={verse} onShare={share} sharing={sharing} />
                <FiestaButton tone="glass" className="mt-6" onClick={onClose}>
                  Terminar
                </FiestaButton>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navegación */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-4 pb-5 pt-3 sm:px-6">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={step === 0}
          className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 font-semibold shadow-[0_3px_0_rgba(0,0,0,0.25)] transition hover:bg-white/15 active:translate-y-0.5 disabled:opacity-0"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Atrás
        </button>
        {!last && (
          <button
            type="button"
            onClick={() => go(1)}
            disabled={blocked}
            className={cn(
              "inline-flex min-h-12 items-center gap-2 rounded-2xl bg-gradient-to-b from-[#ffd36e] to-[#f0a81f] px-5 font-semibold text-[#3b2600] shadow-[0_4px_0_#9a6504,0_10px_24px_rgba(240,168,31,0.35)] transition active:translate-y-[3px] active:shadow-[0_1px_0_#9a6504] disabled:opacity-40",
              screen === "vela" && !prayed && "opacity-80",
            )}
          >
            {nextLabel[screen]} <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed inset-x-4 bottom-24 z-[96] mx-auto max-w-md rounded-2xl bg-white px-5 py-4 text-center font-semibold text-[#0f2547] shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
