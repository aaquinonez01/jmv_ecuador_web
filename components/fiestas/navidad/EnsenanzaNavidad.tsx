"use client";
// La enseñanza del 25 de diciembre, convertida en escenas para tocar (antes de la vela y las preguntas):
// 1. La estrella no se queda quieta: guías a los magos hasta Belén (Mt 2,1-2)
// 2. La Navidad no termina hoy: la octava y el tiempo de Navidad
// 3. Los pastores: el ángel, el «Gloria» y la carrera a Belén (Lc 2,8-20 · Jn 1,14)
// 4. Los nueve verbos de la novena encienden el pesebre
// 5. San Vicente: «a costa de nuestros brazos» → un solo compromiso para enero
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { FiestaButton } from "../ui";

type Props = { done: boolean; onDone: () => void };

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#f5c867]">{children}</p>;
}

function Titulo({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{children}</h2>;
}

function Cita({ texto, cita, className }: { texto: string; cita: string; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("mx-auto max-w-sm rounded-2xl border border-[#f5c867]/40 bg-[#f5c867]/10 px-5 py-4", className)}
    >
      <p className="font-display text-xl italic leading-snug">«{texto}»</p>
      <p className="mt-1 text-sm font-semibold text-[#f5c867]">{cita}</p>
    </motion.div>
  );
}

/** Estrella pequeña (sin gradientes con id, para no repetir ids en la página) */
function Estrellita({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="52" r="46" fill="#ffd36e" opacity="0.25" />
      <polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38" fill="#ffd36e" stroke="#fff3c4" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

/** Llama a onDone una sola vez cuando la escena termina */
function useFin(fin: boolean, done: boolean, onDone: () => void) {
  const called = useRef(done);
  useEffect(() => {
    if (fin && !called.current) {
      called.current = true;
      onDone();
    }
  }, [fin, onDone]);
}

/* ------------------------------------------------------------------ */
/* 1. La estrella guía a los magos                                       */
/* ------------------------------------------------------------------ */

const STAR = 64;

export function SeguirEstrella({ done, onDone }: Props) {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const x = useMotionValue(0);
  const [p, setP] = useState(done ? 1 : 0);
  // Los magos van detrás de la estrella, un poco más lentos
  const magosX = useTransform(x, (v) => v * 0.78);

  useEffect(() => {
    const medir = () => setMax(Math.max(0, (track.current?.offsetWidth ?? 0) - STAR));
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);
  useEffect(() => {
    if (done && max) x.set(-max);
  }, [done, max, x]);
  useEffect(
    () =>
      x.on("change", (v) => {
        if (max) setP(Math.min(1, Math.max(0, -v / max)));
      }),
    [x, max],
  );

  const llego = p > 0.95;
  useFin(llego, done, onDone);

  const avanzar = () => {
    const destino = Math.max(-max, x.get() - max / 3);
    animate(x, destino, { duration: reduce ? 0 : 0.7, ease: "easeInOut" });
  };

  return (
    <div className="w-full">
      <Kicker>La estrella no se queda quieta</Kicker>
      <Titulo>{llego ? "¡Llegaron a Belén!" : "Guía a los magos"}</Titulo>
      <p className="mx-auto mt-2 max-w-md text-white/75">
        {llego ? "Vienen a adorar al Niño. Su llegada se celebra en la Epifanía." : "Desde Oriente vienen siguiendo la estrella. Arrástrala hasta Belén 👈"}
      </p>

      <div className="relative mx-auto mt-6 h-64 w-full max-w-[400px] overflow-hidden rounded-[2rem] border-2 border-white/15 bg-gradient-to-b from-[#0b1733] via-[#1d3a6e] to-[#3a3a5e]">
        {/* Etiquetas */}
        <span className="absolute left-3 top-3 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white/70">Belén</span>
        <span className="absolute right-3 top-3 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white/70">Oriente</span>
        {/* Dunas */}
        <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-24 w-full" aria-hidden="true">
          <path d="M0,50 Q80,20 160,48 T320,40 T400,44 L400,90 L0,90 Z" fill="#c99a5b" opacity="0.55" />
          <path d="M0,66 Q100,44 200,64 T400,60 L400,90 L0,90 Z" fill="#a9773c" />
        </svg>
        {/* El establo */}
        <div className="absolute bottom-6 left-3 text-5xl" aria-hidden="true">
          🛖
        </div>
        {llego && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-8 left-0 top-16 w-24 bg-gradient-to-b from-[#ffe7a3]/50 to-transparent [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]"
          />
        )}
        {/* Los magos */}
        <motion.div aria-hidden="true" style={{ x: magosX }} className="absolute bottom-5 right-2 flex items-end gap-0.5 text-3xl">
          <motion.span animate={reduce || llego ? undefined : { y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity }}>
            🐪
          </motion.span>
          <motion.span animate={reduce || llego ? undefined : { y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}>
            🐪
          </motion.span>
          <motion.span animate={reduce || llego ? undefined : { y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}>
            🐪
          </motion.span>
        </motion.div>
        {/* La estrella */}
        <div ref={track} className="absolute inset-x-3 top-12 h-16">
          <motion.div
            drag={llego ? false : "x"}
            dragConstraints={{ left: -max, right: 0 }}
            dragElastic={0.05}
            dragMomentum={false}
            style={{ x, width: STAR, height: STAR }}
            whileDrag={{ scale: 1.2 }}
            className="absolute right-0 top-0 cursor-grab touch-none active:cursor-grabbing"
            aria-label="La estrella de Belén"
          >
            <motion.div animate={reduce ? undefined : { rotate: [0, 10, 0], scale: [1, 1.08, 1] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <Estrellita className="h-full w-full drop-shadow-[0_0_18px_rgba(255,211,110,0.95)]" />
            </motion.div>
          </motion.div>
        </div>
        {/* Avance */}
        <div className="absolute inset-x-6 bottom-2 h-1.5 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
          <div className="ml-auto h-full rounded-full bg-[#ffd36e]" style={{ width: `${p * 100}%` }} />
        </div>
      </div>

      {!llego ? (
        <button type="button" onClick={avanzar} className="mt-4 min-h-11 px-3 text-sm text-white/60 underline underline-offset-4">
          o toca aquí para mover la estrella
        </button>
      ) : (
        <div className="mt-5 space-y-3">
          <Cita texto="Vimos su estrella en Oriente y venimos a adorarlo" cita="Mt 2,2" />
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
            👑 Epifanía · tradicionalmente el 6 de enero
          </p>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. La Navidad no termina hoy                                          */
/* ------------------------------------------------------------------ */

const OCTAVA = [
  { d: "25", m: "Dic" },
  { d: "26", m: "Dic" },
  { d: "27", m: "Dic" },
  { d: "28", m: "Dic" },
  { d: "29", m: "Dic" },
  { d: "30", m: "Dic" },
  { d: "31", m: "Dic" },
  { d: "1", m: "Ene" },
];

const DESPUES = [
  { emoji: "👑", titulo: "Epifanía", texto: "Llegan los magos" },
  { emoji: "🕊️", titulo: "Bautismo del Señor", texto: "Aquí termina el tiempo de Navidad" },
];

export function Octava({ done, onDone }: Props) {
  const [fase, setFase] = useState(done ? 2 : 0);
  useFin(fase === 2, done, onDone);

  return (
    <div className="w-full">
      <Kicker>¿Sabías que…?</Kicker>
      <Titulo>La Navidad no termina hoy</Titulo>
      <p className="mx-auto mt-2 max-w-md text-white/75">
        {fase === 0 && "Hoy es 25. Toca el botón y mira cuántos días dura esta fiesta."}
        {fase === 1 && "Ocho días celebrados como si fueran un solo gran día: la octava de Navidad."}
        {fase === 2 && "Y después de la octava, el tiempo de Navidad sigue."}
      </p>

      <div className="relative mx-auto mt-6 max-w-[400px]">
        <div className={cn("relative rounded-3xl p-3 transition-colors duration-700", fase >= 1 ? "bg-[#ffd36e]/15 ring-2 ring-[#ffd36e]" : "")}>
          <div className="flex justify-between gap-1">
            {OCTAVA.map((o, i) => {
              const on = fase >= 1 || i === 0;
              return (
                <motion.div
                  key={o.d}
                  initial={false}
                  animate={on ? { scale: [1, 1.25, 1], opacity: 1 } : { scale: 1, opacity: 0.4 }}
                  transition={{ delay: fase >= 1 ? i * 0.15 : 0, duration: 0.5 }}
                  className={cn(
                    "flex w-9 flex-col items-center rounded-xl py-1.5 text-center sm:w-11",
                    on ? "bg-gradient-to-b from-[#fff3c4] to-[#f5c867] text-[#3b2600] shadow-[0_0_16px_rgba(255,211,110,0.6)]" : "bg-white/10 text-white",
                  )}
                >
                  <span className="text-base font-bold leading-none">{o.d}</span>
                  <span className="mt-0.5 text-[9px] font-semibold uppercase">{o.m}</span>
                </motion.div>
              );
            })}
          </div>
          {fase >= 1 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-2 text-sm font-bold text-[#ffe7a3]">
              8 días = 1 solo gran día ✨
            </motion.p>
          )}
        </div>

        {/* El camino sigue */}
        <AnimatePresence>
          {fase === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 flex flex-col items-center">
              {DESPUES.map((s, i) => (
                <motion.div key={s.titulo} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.6 }} className="flex flex-col items-center">
                  <span className="h-8 w-1 rounded-full bg-gradient-to-b from-[#ffd36e] to-[#ffd36e]/30" aria-hidden="true" />
                  <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-left">
                    <span className="text-3xl" aria-hidden="true">
                      {s.emoji}
                    </span>
                    <div>
                      <p className="font-bold">{s.titulo}</p>
                      <p className="text-sm text-white/70">{s.texto}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6">
        {fase === 0 && (
          <FiestaButton tone="gold" className="px-7" onClick={() => setFase(1)}>
            Encender la octava ✨
          </FiestaButton>
        )}
        {fase === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            <FiestaButton tone="glass" className="px-7" onClick={() => setFase(2)}>
              ¿Y ahí termina? 🤔
            </FiestaButton>
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Los pastores                                                       */
/* ------------------------------------------------------------------ */

/** Lugares fijos para la multitud del cielo (no al azar: el servidor y el navegador dibujan igual) */
const MULTITUD = [
  [12, 14], [26, 8], [40, 18], [58, 10], [72, 16], [86, 8], [20, 28], [48, 30], [66, 26], [82, 30], [34, 36], [90, 20],
];

export function Pastores({ done, onDone }: Props) {
  const reduce = useReducedMotion();
  const [fase, setFase] = useState(done ? 3 : 0);
  useFin(fase === 3, done, onDone);

  useEffect(() => {
    if (fase !== 2) return;
    const t = setTimeout(() => setFase(3), reduce ? 200 : 2200);
    return () => clearTimeout(t);
  }, [fase, reduce]);

  return (
    <div className="w-full">
      <Kicker>La Palabra de hoy</Kicker>
      <Titulo>
        {fase === 0 && "Una noche en el campo"}
        {fase === 1 && "¡Gloria a Dios en el cielo!"}
        {fase >= 2 && "¡Fueron de prisa!"}
      </Titulo>
      <p className="mx-auto mt-2 max-w-md text-white/75">
        {fase === 0 && "Unos pastores cuidan sus ovejas. De pronto, una luz… Tócala 👆"}
        {fase === 1 && "Un ángel les anuncia una gran alegría, y una multitud del cielo alaba a Dios (Lc 2,13-14)."}
        {fase >= 2 && "Encontraron a María, a José y al Niño acostado en el pesebre (Lc 2,16)."}
      </p>

      <div className="relative mx-auto mt-6 h-72 w-full max-w-[400px] overflow-hidden rounded-[2rem] border-2 border-white/15 bg-gradient-to-b from-[#0b1733] via-[#16305c] to-[#244a3a]">
        {/* La luz del ángel */}
        {fase === 0 && (
          <motion.button
            type="button"
            onClick={() => setFase(1)}
            aria-label="Tocar la luz"
            className="absolute left-1/2 top-8 grid h-20 w-20 -translate-x-1/2 place-items-center rounded-full"
            animate={reduce ? undefined : { scale: [1, 1.15, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            <span className="absolute inset-0 rounded-full bg-[#ffd36e]/40 blur-xl" />
            <span className="absolute inset-3 animate-ping rounded-full bg-white/50" />
            <span className="relative text-3xl">✨</span>
          </motion.button>
        )}
        {fase >= 1 && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,231,163,0.55),transparent_60%)]"
            />
            <motion.div aria-hidden="true" initial={{ scale: 0, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 160, damping: 12 }} className="absolute left-1/2 top-6 -ml-8 text-6xl">
              👼
            </motion.div>
            {MULTITUD.map(([l, t], i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="absolute text-lg"
                style={{ left: `${l}%`, top: `${t}%` }}
              >
                {i % 3 === 0 ? "👼" : "✨"}
              </motion.span>
            ))}
          </>
        )}
        {/* El establo, a la derecha */}
        <div className="absolute bottom-6 right-3 flex flex-col items-center" aria-hidden="true">
          {fase >= 3 && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mb-1 flex gap-0.5 rounded-full bg-[#fff3c4] px-2 py-0.5 text-xl">
              <span>👩</span>
              <span>👶</span>
              <span>👨</span>
            </motion.div>
          )}
          <span className="text-5xl">🛖</span>
        </div>
        {/* Los pastores y las ovejas */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ left: fase >= 2 ? "46%" : "3%" }}
          transition={{ duration: reduce ? 0 : 2, ease: "easeInOut" }}
          className="absolute bottom-5 flex items-end gap-0.5 text-3xl"
        >
          <motion.span animate={fase === 2 && !reduce ? { y: [0, -6, 0] } : undefined} transition={{ duration: 0.35, repeat: Infinity }}>
            🧔
          </motion.span>
          <motion.span animate={fase === 2 && !reduce ? { y: [0, -6, 0] } : undefined} transition={{ duration: 0.35, repeat: Infinity, delay: 0.15 }}>
            👦
          </motion.span>
          <span className="text-2xl">🐑</span>
          <span className="text-2xl">{fase === 0 ? "💤" : "🐑"}</span>
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-6 bg-[#1c3a2c]" aria-hidden="true" />
      </div>

      <div className="mt-6">
        {fase === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
            <FiestaButton tone="gold" className="px-7" onClick={() => setFase(2)}>
              ¡Vamos a Belén! 🏃
            </FiestaButton>
          </motion.div>
        )}
        {fase >= 3 && (
          <div className="space-y-3">
            <p className="mx-auto max-w-sm text-white/80">…y volvieron glorificando y alabando a Dios por todo lo que habían visto y oído (Lc 2,20). 🙌</p>
            <Cita texto="El Verbo se hizo carne y habitó entre nosotros" cita="Jn 1,14" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Los nueve verbos encienden el pesebre                              */
/* ------------------------------------------------------------------ */

const VERBOS = [
  { verbo: "Ser humanos", emoji: "🧡", capa: "/fiestas/navidad/1-establo.svg" },
  { verbo: "Escuchar", emoji: "👂", capa: "/fiestas/navidad/9-maria.svg" },
  { verbo: "Cuidar", emoji: "🤲", capa: "/fiestas/navidad/3-pesebre.svg" },
  { verbo: "Acompañar", emoji: "👣", capa: "/fiestas/navidad/5-ovejas.svg" },
  { verbo: "Acoger", emoji: "🏠", capa: "/fiestas/navidad/4-buey-burro.svg" },
  { verbo: "Compartir", emoji: "🍞", capa: "/fiestas/navidad/6-pastores.svg" },
  { verbo: "Reconciliar", emoji: "🕊️", capa: "/fiestas/navidad/7-angel.svg" },
  { verbo: "Construir", emoji: "🔨", capa: "/fiestas/navidad/8-jose.svg" },
  { verbo: "Amar", emoji: "❤️", capa: "/fiestas/navidad/10-nino.svg" },
];

export function NueveVerbos({ done, onDone, base, starLayer }: Props & { base: string | null; starLayer: string }) {
  const [on, setOn] = useState<Set<number>>(() => (done ? new Set(VERBOS.map((_, i) => i)) : new Set()));
  const todos = on.size === VERBOS.length;
  useFin(todos, done, onDone);

  return (
    <div className="w-full">
      <Kicker>Nueve verbos para llevar</Kicker>
      <Titulo>{todos ? "¡Tu pesebre brilla!" : "Enciende tu pesebre"}</Titulo>
      <p className="mx-auto mt-2 max-w-md text-white/75">
        {todos
          ? "Dios los conjugó primero en Belén. No son una lista para memorizar: son una forma de vivir."
          : `Cada día de la novena aprendiste un verbo. Tócalos para encender cada figura (${on.size}/9).`}
      </p>

      <div className="relative mx-auto mt-5 w-full max-w-[300px] overflow-hidden rounded-[2rem] border-2 border-white/15 bg-[radial-gradient(circle_at_50%_25%,#2b4f8f,#0b1733_70%)]">
        <div className="relative aspect-square w-full">
          {base && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={base} alt="" className={cn("absolute inset-0 h-full w-full transition duration-700", todos ? "brightness-110" : "brightness-50")} />
          )}
          {VERBOS.map((v, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={v.capa}
              src={v.capa}
              alt=""
              className={cn("absolute inset-0 h-full w-full transition-all duration-700", on.has(i) ? "opacity-100" : "opacity-15 grayscale")}
            />
          ))}
          {todos && (
            <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={starLayer} alt="" className="absolute inset-0 h-full w-full" />
              <div aria-hidden="true" className="absolute left-1/2 top-[15%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd36e]/50 blur-3xl" />
            </motion.div>
          )}
        </div>
      </div>

      <div className="mx-auto mt-5 grid max-w-[400px] grid-cols-3 gap-2">
        {VERBOS.map((v, i) => {
          const lit = on.has(i);
          return (
            <motion.button
              key={v.verbo}
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setOn((s) => new Set(s).add(i))}
              aria-pressed={lit}
              className={cn(
                "flex min-h-16 flex-col items-center justify-center rounded-2xl px-1 py-2 text-sm font-bold leading-tight transition-colors",
                lit ? "bg-gradient-to-b from-[#fff3c4] to-[#f5c867] text-[#3b2600] shadow-[0_0_16px_rgba(255,211,110,0.55)]" : "border border-white/25 bg-white/10 text-white",
              )}
            >
              <span className="text-xl" aria-hidden="true">
                {v.emoji}
              </span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase opacity-70">Día {i + 1}</span>
              {v.verbo}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Un solo compromiso para enero                                      */
/* ------------------------------------------------------------------ */

const GLOBOS = [
  { emoji: "🤝", texto: "Visitar a alguien que está solo", color: "#e85d75" },
  { emoji: "👂", texto: "Escuchar a mi familia sin el celular", color: "#4f8fe0" },
  { emoji: "🍞", texto: "Compartir con quien lo necesita", color: "#f0a81f" },
  { emoji: "🕊️", texto: "Pedir perdón a alguien", color: "#7c6ee6" },
  { emoji: "📚", texto: "Ayudar a alguien con sus tareas", color: "#2fa36b" },
  { emoji: "📞", texto: "Llamar a mis abuelos cada semana", color: "#e07a3a" },
  { emoji: "🏠", texto: "Ayudar en casa sin que me lo pidan", color: "#d14b9b" },
  { emoji: "🧺", texto: "Servir con mi grupo a los pobres", color: "#1fa3a3" },
  { emoji: "🙏", texto: "Rezar cinco minutos cada noche", color: "#5a6fd6" },
  { emoji: "😊", texto: "Acoger al nuevo del grupo", color: "#c9a227" },
];

export function UnCompromiso({ elegido, onElegir }: { elegido: number | null; onElegir: (i: number | null) => void }) {
  const reduce = useReducedMotion();
  const done = elegido !== null;
  const [visto, setVisto] = useState(done);
  const [volar] = useState(!done);
  const setElegido = onElegir;

  if (!visto) {
    return (
      <div className="w-full">
        <Kicker>Como vicentinos</Kicker>
        <Titulo>Amar con los brazos</Titulo>
        <motion.div
          aria-hidden="true"
          className="mx-auto mt-6 flex items-center justify-center gap-3 text-6xl"
          animate={reduce ? undefined : { rotate: [0, -6, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.8 }}
        >
          <span>💪</span>
          <span>❤️</span>
          <span className="inline-block -scale-x-100">💪</span>
        </motion.div>
        <Cita
          className="mt-6"
          texto="Amemos a Dios, hermanos míos, amemos a Dios, pero que sea a costa de nuestros brazos y con el sudor de nuestra frente"
          cita="San Vicente de Paúl"
        />
        <p className="mx-auto mt-4 max-w-sm text-white/75">El amor no se queda en sentimiento: se vuelve obras concretas de servicio.</p>
        <FiestaButton tone="gold" className="mt-6 px-7" onClick={() => setVisto(true)}>
          Elegir mi compromiso 🎈
        </FiestaButton>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Kicker>Mi compromiso para enero</Kicker>
      <Titulo>{elegido === null ? "Elige solo uno" : "¡Este es el tuyo!"}</Titulo>
      <p className="mx-auto mt-2 max-w-md text-white/75">
        {elegido === null
          ? "Mejor uno realista que diez olvidados. Toca el globo que sí vas a cumplir."
          : "Que cuando desarmes el pesebre, quede algo armado en ti."}
      </p>

      {elegido === null ? (
        <div className="mx-auto mt-6 grid max-w-[400px] grid-cols-2 gap-x-3 gap-y-4">
          {GLOBOS.map((g, i) => (
            <motion.button
              key={g.texto}
              type="button"
              onClick={() => setElegido(i)}
              initial={{ opacity: 0, y: 30 }}
              animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -5, 0] }}
              transition={reduce ? undefined : { opacity: { delay: i * 0.05 }, y: { duration: 2.4 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.1 } }}
              whileTap={{ scale: 0.92 }}
              className="flex flex-col items-center"
            >
              <span
                className="relative flex min-h-24 w-full flex-col items-center justify-center rounded-[50%_50%_46%_46%] px-3 py-3 text-sm font-semibold leading-tight text-white shadow-[inset_-6px_-8px_0_rgba(0,0,0,0.15)]"
                style={{ backgroundColor: g.color }}
              >
                <span className="text-2xl" aria-hidden="true">
                  {g.emoji}
                </span>
                {g.texto}
              </span>
              <span className="h-5 w-px bg-white/50" aria-hidden="true" />
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="relative mx-auto mt-6 max-w-[360px]">
          {/* Los demás globos se van volando */}
          {!reduce &&
            volar &&
            GLOBOS.map((g, i) =>
              i === elegido ? null : (
                <motion.span
                  key={g.texto}
                  aria-hidden="true"
                  initial={{ opacity: 1, y: 0, x: ((i % 5) - 2) * 60 }}
                  animate={{ opacity: 0, y: -520 }}
                  transition={{ duration: 2 + (i % 4) * 0.3, ease: "easeIn" }}
                  className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-10 rounded-[50%_50%_46%_46%]"
                  style={{ backgroundColor: g.color }}
                />
              ),
            )}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
            className="relative rounded-[2rem] bg-[#fff8e6] p-6 text-[#3b2600] shadow-[0_0_50px_-6px_rgba(255,211,110,0.9)]"
          >
            <p className="text-5xl" aria-hidden="true">
              {GLOBOS[elegido].emoji}
            </p>
            <p className="font-display mt-2 text-2xl font-semibold leading-snug">{GLOBOS[elegido].texto}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs font-semibold">
              <span className="rounded-xl bg-[#f5c867]/30 px-2 py-2">❓ Qué harás</span>
              <span className="rounded-xl bg-[#f5c867]/30 px-2 py-2">👥 Con quién</span>
              <span className="rounded-xl bg-[#f5c867]/30 px-2 py-2">📅 Cuándo lo revisas</span>
            </div>
          </motion.div>
          <p className="mx-auto mt-4 max-w-sm text-white/80">Cuéntaselo hoy a alguien de confianza o a tu grupo, para que te ayude a cumplirlo. 💛</p>
          <button type="button" onClick={() => setElegido(null)} className="mt-2 min-h-11 px-3 text-sm text-white/55 underline underline-offset-4">
            Elegir otro
          </button>
        </div>
      )}
    </div>
  );
}
