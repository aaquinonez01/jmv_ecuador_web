"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, MessagesSquare, Scissors, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { Confetti, FiestaButton } from "@/components/fiestas/ui";
import AuthDialog from "@/components/fiestas/AuthDialog";
import { errorMessage, hasSession } from "@/lib/fiestas/api";
import { completeLesson } from "@/lib/formaciones/api";
import Icono, { IconoArte } from "./Icono";
import Profundizar from "./Profundizar";
import {
  CONVERSEN_FINAL,
  FUENTES,
  ICONO,
  ME_LLEVO,
  ORACION,
  P1,
  P2,
  P3,
  PERSONA_NATURALEZA,
  RAZONAMIENTO,
  SLUG,
  TARJETAS,
  TITULO,
  VENERAR,
  type Cita,
  type Opcion,
} from "./contenido";

// La formación «María, Madre de Dios» a pantalla completa: escenas cortas con algo que
// tocar en cada una y pausas de silencio entre los temas. `group`: modo reunión (para
// proyectar), letra más grande, preguntas para conversar y las pausas se pueden saltar.

type StepId = "respira" | "icono" | "quien" | "p1" | "pesebre" | "p2" | "p3" | "maria" | "juego" | "razon" | "venerar" | "cierre";

const STEPS: { id: StepId; next: string }[] = [
  { id: "respira", next: "Empezar" },
  { id: "icono", next: "Seguir" },
  { id: "quien", next: "Primera pregunta" },
  { id: "p1", next: "Un momento de silencio" },
  { id: "pesebre", next: "Segunda pregunta" },
  { id: "p2", next: "Tercera pregunta" },
  { id: "p3", next: "Un momento con María" },
  { id: "maria", next: "¿Fiel o herejía?" },
  { id: "juego", next: "Arma la conclusión" },
  { id: "razon", next: "¿Entonces es una diosa?" },
  { id: "venerar", next: "Para terminar" },
  { id: "cierre", next: "Salir" },
];

const KEY = `jmv-formacion:${SLUG}`;

export default function Theotokos({
  open,
  group,
  onClose,
  onFinished,
}: {
  open: boolean;
  group: boolean;
  onClose: () => void;
  onFinished?: () => void;
}) {
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState<Set<StepId>>(new Set());
  const [score, setScore] = useState<{ ok: number; total: number } | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  // Retoma donde se quedó (solo en el modo personal)
  useEffect(() => {
    if (!open) return;
    if (group) {
      setStep(0);
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as { step?: number; ready?: StepId[] } | null;
      if (saved?.step && saved.step < STEPS.length) {
        setStep(saved.step);
        setReady(new Set(saved.ready ?? []));
      }
    } catch {
      /* sin almacenamiento */
    }
  }, [open, group]);

  useEffect(() => {
    if (!open || group) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ step, ready: [...ready] }));
    } catch {
      /* sin almacenamiento */
    }
  }, [open, group, step, ready]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [step]);

  if (!open || typeof document === "undefined") return null;
  const cur = STEPS[step];
  const markReady = (id: StepId) => setReady((s) => (s.has(id) ? s : new Set(s).add(id)));
  const canNext = ready.has(cur.id);
  const go = (d: number) => setStep((s) => Math.min(STEPS.length - 1, Math.max(0, s + d)));

  const scene = (() => {
    const r = () => markReady(cur.id);
    switch (cur.id) {
      case "respira":
        return (
          <Pausa
            key="respira"
            group={group}
            seconds={group ? 20 : 24}
            kicker={TITULO}
            title="Antes de empezar, respira"
            lines={[
              "Deja el celular quieto en tus manos.",
              "Inhala despacio… exhala despacio.",
              "«Ven, Espíritu Santo, abre mi mente y mi corazón.»",
              "María, enséñame a mirar a tu Hijo.",
            ]}
            onReady={r}
          />
        );
      case "icono":
        return <EscenaIcono group={group} onReady={r} />;
      case "quien":
        return <EscenaQuien group={group} onReady={r} />;
      case "p1":
        return <EscenaP1 group={group} onReady={r} />;
      case "pesebre":
        return (
          <Pausa
            key="pesebre"
            group={group}
            seconds={20}
            kicker="Pausa"
            title="Mira al Niño en brazos de María"
            art="nino"
            lines={["Ese niño pequeño…", "…existe desde siempre.", "Es Dios, y quiso tener una mamá.", "En silencio, dile: «Jesús, gracias por hacerte uno de nosotros»."]}
            onReady={r}
          />
        );
      case "p2":
        return <EscenaP2 group={group} onReady={r} />;
      case "p3":
        return <EscenaP3 group={group} onReady={r} />;
      case "maria":
        return (
          <Pausa
            key="maria"
            group={group}
            seconds={20}
            kicker="Pausa"
            title="Un momento con María"
            art="maria"
            lines={["María cargó, alimentó y arrulló a Dios.", "Y hoy también es tu madre.", "En silencio, dile algo con tus palabras.", "«Santa María, Madre de Dios, ruega por nosotros.»"]}
            onReady={r}
          />
        );
      case "juego":
        return (
          <JuegoTarjetas
            group={group}
            onDone={(ok, total) => {
              setScore({ ok, total });
              r();
            }}
          />
        );
      case "razon":
        return <Razonamiento group={group} onReady={r} />;
      case "venerar":
        return <Venerar group={group} onReady={r} />;
      case "cierre":
        return <Cierre group={group} score={score} onReady={r} onFinished={onFinished} />;
    }
  })();

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={TITULO}
      className={`fixed inset-0 z-[90] flex flex-col bg-[radial-gradient(120%_80%_at_50%_0%,#1d4e8a_0%,#0f2547_45%,#070d1d_100%)] text-white ${
        group ? "text-[1.12rem] sm:text-xl" : ""
      }`}
    >
      {/* Cabecera: progreso y cerrar */}
      <div className="flex items-center gap-3 px-4 pb-2 pt-[max(env(safe-area-inset-top),0.75rem)]">
        <div className="flex flex-1 gap-1" aria-label={`Paso ${step + 1} de ${STEPS.length}`}>
          {STEPS.map((s, i) => (
            <span key={s.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
              <motion.span
                className="block h-full rounded-full bg-[#ffd36e]"
                initial={false}
                animate={{ width: i < step ? "100%" : i === step ? (ready.has(s.id) ? "100%" : "40%") : "0%" }}
              />
            </span>
          ))}
        </div>
        {group && <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/80">Modo reunión</span>}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar la formación"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 transition hover:bg-white/20"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div ref={scroller} className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-6">
        <div className={`mx-auto ${group ? "max-w-3xl" : "max-w-xl"}`}>
          <AnimatePresence mode="wait">
            <motion.div key={cur.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
              {scene}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navegación */}
      <div className="border-t border-white/10 bg-[#070d1d]/70 px-4 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur">
        <div className={`mx-auto flex items-center gap-3 ${group ? "max-w-3xl" : "max-w-xl"}`}>
          {step > 0 && (
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Volver"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/10 transition hover:bg-white/20"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          <FiestaButton
            className="flex-1"
            disabled={!canNext}
            onClick={() => (step === STEPS.length - 1 ? onClose() : go(1))}
          >
            {canNext ? cur.next : "Completa esta parte"}
            {canNext && step < STEPS.length - 1 && <ArrowRight className="h-5 w-5" aria-hidden="true" />}
          </FiestaButton>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/* ───────────── Piezas comunes ───────────── */

function Kicker({ children }: { children: ReactNode }) {
  return <p className="pt-4 text-xs font-bold uppercase tracking-[0.22em] text-[#ffd36e]">{children}</p>;
}

function Titulo({ children }: { children: ReactNode }) {
  return <h2 className="mt-1 font-display text-[1.75em] font-semibold leading-tight text-balance">{children}</h2>;
}

function Parrafo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-3 leading-relaxed text-white/85 ${className}`}>{children}</p>;
}

/** Pregunta para conversar (en reunión) o para pensar (en el celular) */
function Conversen({ group, children }: { group: boolean; children: ReactNode }) {
  return (
    <div className={`mt-4 flex gap-3 rounded-2xl border p-4 ${group ? "border-[#ffd36e]/50 bg-[#ffd36e]/10" : "border-white/15 bg-white/[0.06]"}`}>
      <MessagesSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#ffd36e]" aria-hidden="true" />
      <div>
        <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#ffd36e]">{group ? "Conversen en comunidad" : "Piensa un momento"}</p>
        <p className="mt-1 leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

function Citas({ citas }: { citas: Cita[] }) {
  return (
    <div className="mt-5 space-y-3">
      {citas.map((c, i) => (
        <motion.figure
          key={c.fuente}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="rounded-2xl border-l-4 border-[#ffd36e] bg-white/[0.07] p-4"
        >
          <blockquote className="font-display text-[1.05em] italic leading-relaxed">«{c.texto}»</blockquote>
          <figcaption className="mt-2 flex items-center gap-1.5 text-[0.8em] font-semibold text-[#ffd36e]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {c.fuente}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

function Ejemplo({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#2fa36b]/25 to-[#2fa36b]/5 p-4 ring-1 ring-[#2fa36b]/40">
      <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#7fe0ae]">💡 Un ejemplo</p>
      <p className="mt-1 leading-relaxed">{children}</p>
    </div>
  );
}

/** Errores antiguos: tarjetas que se voltean */
function Errores({ items }: { items: { nombre: string; texto: string }[] }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  return (
    <div className="mt-5">
      <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#ff9b9b]">⚠️ Cuidado con estos errores antiguos · tócalos</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {items.map((e) => {
          const on = open.has(e.nombre);
          return (
            <button
              key={e.nombre}
              type="button"
              onClick={() => setOpen((s) => new Set(s).add(e.nombre))}
              className="rounded-2xl border border-[#ff9b9b]/30 bg-[#c42a29]/10 p-3 text-left transition hover:bg-[#c42a29]/20"
              aria-expanded={on}
            >
              <span className="flex items-center justify-between font-semibold">
                {e.nombre}
                {!on && <ChevronDown className="h-4 w-4 text-white/60" aria-hidden="true" />}
              </span>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="block overflow-hidden">
                    <span className="mt-1 block text-[0.9em] leading-relaxed text-white/85">{e.texto}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Pregunta con opciones: primero responde, luego se explica */
function Encuesta({
  pregunta,
  conversen,
  opciones,
  group,
  onAnswered,
}: {
  pregunta: string;
  conversen: string;
  opciones: Opcion[];
  group: boolean;
  onAnswered: () => void;
}) {
  const [pick, setPick] = useState<number | null>(null);
  const [tries, setTries] = useState<Set<number>>(new Set());
  const solved = pick !== null && opciones[pick].ok;
  return (
    <div>
      <div className="mt-4 rounded-3xl bg-white p-5 text-[#0f2547] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
        <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#1d4e8a]">❓ La pregunta</p>
        <p className="mt-1 font-display text-[1.35em] font-semibold leading-snug">{pregunta}</p>
      </div>
      <Conversen group={group}>{conversen}</Conversen>
      <p className="mt-5 text-[0.85em] font-semibold text-white/70">{group ? "Voten a mano alzada y luego toquen la respuesta:" : "¿Tú qué responderías?"}</p>
      <div className="mt-2 space-y-2">
        {opciones.map((o, i) => {
          const tried = tries.has(i);
          return (
            <motion.button
              key={o.texto}
              type="button"
              disabled={solved}
              onClick={() => {
                setPick(i);
                setTries((s) => new Set(s).add(i));
                if (o.ok) onAnswered();
              }}
              animate={pick === i && !o.ok ? { x: [0, -8, 8, -5, 5, 0] } : {}}
              className={`flex w-full items-center gap-3 rounded-2xl border-2 p-4 text-left font-medium transition ${
                tried && o.ok
                  ? "border-[#2fa36b] bg-[#2fa36b]/20"
                  : tried
                    ? "border-[#ff9b9b]/50 bg-[#c42a29]/10 text-white/70"
                    : "border-white/15 bg-white/[0.06] hover:border-[#ffd36e]/60 hover:bg-white/10"
              }`}
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold ${
                  tried && o.ok ? "bg-[#2fa36b]" : tried ? "bg-[#c42a29]/60" : "bg-white/15"
                }`}
              >
                {tried && o.ok ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : tried ? "✕" : String.fromCharCode(65 + i)}
              </span>
              {o.texto}
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        {pick !== null && (
          <motion.p
            key={pick}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-3 rounded-2xl p-4 leading-relaxed ${opciones[pick].ok ? "bg-[#2fa36b]/20 text-white" : "bg-white/[0.07] text-white/90"}`}
            role="status"
          >
            {opciones[pick].eco}
            {!opciones[pick].ok && <span className="mt-1 block text-[0.85em] text-[#ffd36e]">Prueba otra opción.</span>}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Pausa de silencio con respiración guiada */
function Pausa({
  group,
  seconds,
  kicker,
  title,
  lines,
  art,
  onReady,
}: {
  group: boolean;
  seconds: number;
  kicker: string;
  title: string;
  lines: string[];
  art?: "nino" | "maria";
  onReady: () => void;
}) {
  const reduce = useReducedMotion();
  const [left, setLeft] = useState(seconds);
  const done = left <= 0;
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  useEffect(() => {
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (done) readyRef.current();
  }, [done]);

  const elapsed = Math.min(seconds, seconds - left);
  const line = lines[Math.min(lines.length - 1, Math.floor((elapsed / seconds) * lines.length))];
  const R = 70;
  const C = 2 * Math.PI * R;

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <Kicker>{kicker}</Kicker>
      <Titulo>{title}</Titulo>
      <div className="relative mt-8 grid h-52 w-52 place-items-center">
        <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="80" cy="80" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
          <motion.circle
            cx="80"
            cy="80"
            r={R}
            fill="none"
            stroke="#ffd36e"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={C}
            initial={false}
            animate={{ strokeDashoffset: C * (1 - elapsed / seconds) }}
            transition={{ duration: 1, ease: "linear" }}
          />
        </svg>
        {art ? (
          <div className="relative h-36 w-36 overflow-hidden rounded-full ring-2 ring-[#ffd36e]/60">
            <div
              className="absolute"
              style={
                art === "nino"
                  ? { width: "250%", height: "316%", left: "-121%", top: "-117%" }
                  : { width: "220%", height: "279%", left: "-56%", top: "-40%" }
              }
            >
              <IconoArte glow />
            </div>
          </div>
        ) : (
          <motion.div
            className="h-28 w-28 rounded-full bg-[radial-gradient(circle,#ffe9a8_0%,#ffd36e_40%,rgba(255,211,110,0.15)_75%)]"
            animate={reduce ? {} : { scale: [0.75, 1.1, 0.75] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </div>
      <div className="mt-6 min-h-[4.5rem] max-w-md">
        <AnimatePresence mode="wait">
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.8 }}
            className="font-display text-[1.2em] italic leading-relaxed text-white/90"
          >
            {line}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-4 text-[0.85em] text-white/60">
        {done ? "Cuando estés listo, sigue." : `${left} s de silencio${group ? " juntos" : ""}`}
      </p>
      {group && !done && (
        <button type="button" onClick={() => setLeft(0)} className="mt-2 text-[0.8em] text-white/50 underline underline-offset-4 hover:text-white">
          Saltar la pausa
        </button>
      )}
    </div>
  );
}

/* ───────────── Escenas ───────────── */

function EscenaIcono({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const need = 4;
  const p = ICONO.find((x) => x.id === active);
  useEffect(() => {
    if (found.size >= need) onReady();
  }, [found, onReady]);
  const tap = (id: string) => {
    setActive(id);
    setFound((s) => new Set(s).add(id));
  };
  return (
    <div>
      <Kicker>Primero, mira</Kicker>
      <Titulo>Un ícono que predica</Titulo>
      <Parrafo>
        Los cristianos de Oriente rezan con íconos: cada detalle enseña algo. Toca los <b className="text-[#ffd36e]">?</b> y descubre qué dice este de María.
      </Parrafo>
      <div className={`mt-5 grid items-start gap-5 ${group ? "sm:grid-cols-[minmax(0,340px)_1fr]" : ""}`}>
        <Icono found={found} active={active} onTap={tap} />
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {p ? (
              <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-3xl bg-white p-5 text-[#0f2547]">
                <p className="font-display text-[1.25em] font-semibold">{p.titulo}</p>
                <p className="mt-2 leading-relaxed">{p.texto}</p>
              </motion.div>
            ) : (
              <motion.p key="none" className="rounded-3xl border border-dashed border-white/25 p-5 text-center text-white/70">
                👆 Toca un punto del ícono
              </motion.p>
            )}
          </AnimatePresence>
          <p className="mt-3 text-center text-[0.85em] text-white/70">
            Descubiertos: <b className="text-[#ffd36e]">{found.size}</b> de {ICONO.length}
            {found.size < need && ` · descubre al menos ${need} para seguir`}
          </p>
          {found.has("mr-thy") && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 rounded-2xl bg-[#ffd36e]/15 p-4 text-center ring-1 ring-[#ffd36e]/50">
              <p className="font-display text-[1.6em] font-semibold tracking-wide text-[#ffd36e]">Θεοτόκος</p>
              <p className="text-[0.9em] text-white/85">
                <b>Theotokos</b>: «la que dio a luz a Dios». Así la proclamó la Iglesia en el Concilio de Éfeso, el año 431.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function EscenaQuien({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [lens, setLens] = useState<"persona" | "naturaleza" | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (seen.size === 2) onReady();
  }, [seen, onReady]);
  const pick = (l: "persona" | "naturaleza") => {
    setLens(l);
    setSeen((s) => new Set(s).add(l));
  };
  const info = lens ? PERSONA_NATURALEZA[lens] : null;
  return (
    <div>
      <Kicker>La clave de todo</Kicker>
      <Titulo>Dos preguntas distintas: ¿quién? y ¿qué?</Titulo>
      <Parrafo>
        Para entender a María hay que mirar primero a Jesús. No es lo mismo preguntar <b>quién es</b> alguien que <b>qué es</b>. Toca las dos lupas.
      </Parrafo>

      <div className="relative mx-auto mt-6 grid h-64 w-64 place-items-center">
        {/* Dos naturalezas: dos anillos */}
        <motion.div
          className="absolute h-56 w-56 rounded-full border-[6px] border-[#ffd36e]"
          initial={false}
          animate={{ opacity: lens === "naturaleza" ? 1 : 0.08, x: lens === "naturaleza" ? -22 : 0, scale: lens === "naturaleza" ? 1 : 0.9 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          style={{ boxShadow: "0 0 30px rgba(255,211,110,0.5)" }}
        />
        <motion.div
          className="absolute h-56 w-56 rounded-full border-[6px] border-[#f4a3a3]"
          initial={false}
          animate={{ opacity: lens === "naturaleza" ? 1 : 0.08, x: lens === "naturaleza" ? 22 : 0, scale: lens === "naturaleza" ? 1 : 0.9 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
        />
        {lens === "naturaleza" && (
          <>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -left-4 top-2 rounded-full bg-[#ffd36e] px-3 py-1 text-xs font-bold text-[#3b2600]">
              ✨ Dios
            </motion.span>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -right-4 top-2 rounded-full bg-[#f4a3a3] px-3 py-1 text-xs font-bold text-[#5a1520]">
              🙂 Hombre
            </motion.span>
          </>
        )}
        {/* El Niño (una sola Persona) */}
        <div className="relative h-36 w-36 overflow-hidden rounded-full ring-4 ring-white/20">
          <div className="absolute" style={{ width: "300%", height: "300%", left: "-165%", top: "-112%" }}>
            <IconoArte />
          </div>
        </div>
        {lens === "persona" && (
          <motion.span
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="absolute -bottom-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#0f2547] shadow-lg"
          >
            ☝️ Uno solo: el Hijo de Dios
          </motion.span>
        )}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {(["persona", "naturaleza"] as const).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => pick(l)}
            aria-pressed={lens === l}
            className={`rounded-2xl border-2 p-4 text-center font-semibold transition ${
              lens === l ? "border-[#ffd36e] bg-[#ffd36e]/15" : "border-white/15 bg-white/[0.06] hover:bg-white/10"
            }`}
          >
            🔍 {PERSONA_NATURALEZA[l].pregunta}
            {seen.has(l) && <Check className="ml-1 inline h-4 w-4 text-[#7fe0ae]" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {info && (
          <motion.div key={lens} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-3xl bg-white p-5 text-[#0f2547]">
            <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#1d4e8a]">{info.pregunta}</p>
            <p className="font-display text-[1.3em] font-semibold">{info.respuesta}</p>
            <p className="mt-1 leading-relaxed">{info.texto}</p>
          </motion.div>
        )}
      </AnimatePresence>
      {seen.size === 2 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 overflow-hidden rounded-2xl ring-1 ring-white/15">
          <table className="w-full text-left text-[0.9em]">
            <thead className="bg-white/10 text-[#ffd36e]">
              <tr>
                <th className="p-3">En Jesús</th>
                <th className="p-3">¿Cuántas?</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-white/10">
                <td className="p-3">Persona (¿quién?)</td>
                <td className="p-3 font-semibold">Una: el Hijo</td>
              </tr>
              <tr className="border-t border-white/10">
                <td className="p-3">Naturaleza (¿qué?)</td>
                <td className="p-3 font-semibold">Dos: divina y humana</td>
              </tr>
            </tbody>
          </table>
        </motion.div>
      )}
      {group && seen.size === 2 && <Conversen group>¿Alguien puede explicarlo con sus palabras a los demás, en una sola frase?</Conversen>}
    </div>
  );
}

/** Pregunta 1 con la línea del tiempo */
function EscenaP1({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [answered, setAnswered] = useState(false);
  const [v, setV] = useState(0);
  const tramo = P1.linea.find((t) => v < t.hasta) ?? P1.linea[P1.linea.length - 1];
  useEffect(() => {
    if (answered && v >= 95) onReady();
  }, [answered, v, onReady]);
  return (
    <div>
      <Kicker>Pregunta 1 de 3</Kicker>
      <Encuesta pregunta={P1.pregunta} conversen={P1.conversen} opciones={P1.opciones} group={group} onAnswered={() => setAnswered(true)} />
      {answered && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mt-7 font-display text-[1.3em] font-semibold">Recorre la historia del Hijo 👇</p>
          <p className="text-[0.9em] text-white/70">Desliza desde la eternidad hasta Belén.</p>
          <div className="relative mt-3 h-44 overflow-hidden rounded-3xl bg-[linear-gradient(90deg,#120a2e_0%,#1d2f6b_55%,#0f2547_100%)] ring-1 ring-white/15">
            {/* Estrellas de fondo */}
            {Array.from({ length: 22 }, (_, i) => (
              <span
                key={i}
                className="absolute h-1 w-1 rounded-full bg-white/70"
                style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 70}%`, opacity: 0.3 + ((i * 7) % 10) / 15 }}
              />
            ))}
            <span className="absolute left-3 top-3 text-[0.75em] font-semibold text-white/70">∞ Desde siempre</span>
            <span className="absolute right-3 top-3 text-[0.75em] font-semibold text-white/70">Belén ✦</span>
            {/* El Hijo eterno: una luz que avanza y se hace niño */}
            <motion.div
              className="absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center"
              animate={{ left: `${8 + v * 0.84}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 30 }}
            >
              <motion.div
                className="rounded-full bg-[radial-gradient(circle,#fff6d6_0%,#ffd36e_45%,rgba(255,211,110,0)_72%)]"
                animate={{ width: v > 66 ? 56 : 80, height: v > 66 ? 56 : 80 }}
              />
              {v > 66 && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute text-3xl" aria-hidden="true">
                  👶
                </motion.span>
              )}
            </motion.div>
            {v > 33 && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#1d4e8a] px-3 py-1 text-[0.75em] font-semibold"
              >
                💙 María dice «sí»
              </motion.span>
            )}
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={v}
            onChange={(e) => setV(Number(e.target.value))}
            aria-label="Recorrer la historia del Hijo de Dios"
            className="mt-4 w-full accent-[#ffd36e]"
          />
          <AnimatePresence mode="wait">
            <motion.div key={tramo.titulo} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 rounded-2xl bg-white/[0.07] p-4">
              <p className="font-semibold text-[#ffd36e]">{tramo.titulo}</p>
              <p className="mt-1 leading-relaxed">{tramo.texto}</p>
            </motion.div>
          </AnimatePresence>
          {v >= 95 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Citas citas={P1.citas} />
              <Ejemplo>{P1.ejemplo}</Ejemplo>
              <Errores items={P1.errores} />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

const PISTAS: Record<string, string> = {
  confusion: "arrastra el círculo «Hombre» encima de «Dios» y suéltalo.",
  separacion: "arrastra el círculo «Hombre» lejos de «Dios» (hacia la derecha, arriba o abajo) y suéltalo.",
  cambio: "toca uno de los dos círculos.",
  division: "toca la cinta blanca «Jesús · una sola Persona».",
};

/** Pregunta 2 con el juego de Calcedonia */
function EscenaP2({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [answered, setAnswered] = useState(false);
  const [found, setFound] = useState<Set<string>>(new Set());
  const [msg, setMsg] = useState<string | null>(null);
  const [shake, setShake] = useState<"dios" | "hombre" | null>(null);
  const [cut, setCut] = useState(0);
  // Al soltar un arrastre no cuenta como toque
  const dragged = useRef(false);
  const [hint, setHint] = useState<string | null>(null);
  // Desde la segunda palabra, la pista de la que falta (o la que se tocó)
  const pista = hint && !found.has(hint) ? hint : found.size >= 2 ? (P2.calcedonia.find((c) => !found.has(c.id))?.id ?? null) : null;
  const all = found.size === P2.calcedonia.length;
  useEffect(() => {
    if (all) onReady();
  }, [all, onReady]);
  const hit = (id: string) => {
    setFound((s) => new Set(s).add(id));
    setMsg(id);
  };
  const m = P2.calcedonia.find((c) => c.id === msg);

  return (
    <div>
      <Kicker>Pregunta 2 de 3</Kicker>
      <Encuesta pregunta={P2.pregunta} conversen={P2.conversen} opciones={P2.opciones} group={group} onAnswered={() => setAnswered(true)} />
      {answered && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mt-7 font-display text-[1.3em] font-semibold">Juega con Calcedonia 🎮</p>
          <Parrafo className="mt-1 text-[0.95em]">
            En el año 451, el Concilio de Calcedonia explicó cómo se unen lo divino y lo humano en Jesús con cuatro palabras. Intenta «romper» la unión y descúbrelas:
          </Parrafo>
          <ul className="mt-2 space-y-1 text-[0.85em] text-white/70">
            <li>👉 Arrastra «Hombre» encima de «Dios»… y luego aléjalo de «Dios».</li>
            <li>👉 Toca un círculo para intentar convertirlo en el otro.</li>
            <li>👉 Toca la cinta ✂️ para intentar cortar a Jesús en dos.</li>
          </ul>

          <div className="relative mt-4 select-none rounded-3xl bg-white/[0.05] px-2 pb-6 pt-8 ring-1 ring-white/10">
            <div className="flex items-center justify-center">
              <motion.button
                type="button"
                onClick={() => {
                  setShake("dios");
                  hit("cambio");
                }}
                animate={shake === "dios" ? { rotate: [0, -10, 10, -6, 6, 0] } : {}}
                onAnimationComplete={() => setShake(null)}
                className="relative z-0 grid h-28 w-28 place-items-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#fff1b8,#f0a81f)] text-center font-bold text-[#3b2600] shadow-[0_0_30px_rgba(255,211,110,0.5)] sm:h-32 sm:w-32"
              >
                ✨<br />Dios
              </motion.button>
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.6}
                dragConstraints={{ left: -110, right: 140, top: -80, bottom: 80 }}
                onDragStart={() => {
                  dragged.current = true;
                }}
                onDragEnd={(_, info) => {
                  setTimeout(() => {
                    dragged.current = false;
                  }, 50);
                  // Hacia «Dios»: mezclarlos. Hacia cualquier otro lado: separarlos
                  const { x, y } = info.offset;
                  if (x < -35) hit("confusion");
                  else if (x > 30 || Math.abs(y) > 35) hit("separacion");
                }}
                onTap={() => {
                  if (dragged.current) return;
                  setShake("hombre");
                  hit("cambio");
                }}
                animate={shake === "hombre" ? { rotate: [0, -10, 10, -6, 6, 0] } : {}}
                className="relative z-10 -ml-3 grid h-28 w-28 cursor-grab touch-none place-items-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#ffe0d6,#e58a8a)] text-center font-bold text-[#5a1520] shadow-xl active:cursor-grabbing sm:h-32 sm:w-32"
                role="button"
                aria-label="Hombre: arrástralo hacia Dios o lejos"
              >
                🙂<br />Hombre
              </motion.div>
            </div>
            <motion.button
              type="button"
              onClick={() => {
                setCut((c) => c + 1);
                hit("division");
              }}
              key={cut}
              animate={cut ? { scaleX: [1, 0.92, 1.04, 1] } : {}}
              className="mx-auto mt-4 flex items-center gap-2 rounded-full bg-white px-5 py-2 font-bold text-[#0f2547] shadow-lg"
            >
              <Scissors className="h-4 w-4" aria-hidden="true" /> Jesús · una sola Persona
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            {m && (
              <motion.div key={m.id + found.size} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-3 rounded-2xl bg-[#ffd36e] p-4 text-[#3b2600]" role="status">
                <p className="font-display text-[1.2em] font-bold">¡No se puede! «{m.nombre}»</p>
                <p className="mt-0.5">{m.texto}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {P2.calcedonia.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => !found.has(c.id) && setHint(c.id)}
                className={`rounded-xl px-3 py-2 text-center text-[0.85em] font-semibold transition ${
                  found.has(c.id) ? "bg-[#2fa36b]/30 text-white ring-1 ring-[#2fa36b]" : "bg-white/[0.06] text-white/50 hover:bg-white/10"
                }`}
              >
                {found.has(c.id) ? `✓ ${c.nombre}` : "🔒 ¿…? · pista"}
              </button>
            ))}
          </div>
          {!all && pista && (
            <p className="mt-2 rounded-xl bg-white/[0.07] p-3 text-center text-[0.9em] text-white/85" role="status">
              💡 Pista: {PISTAS[pista]}
            </p>
          )}

          {all && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="mt-5 rounded-2xl bg-white/[0.07] p-4 leading-relaxed">
                Por eso decimos que Jesús es <b className="text-[#ffd36e]">100% Dios y 100% hombre</b>: una sola Persona con dos naturalezas completas. La Iglesia llama a esto <b>unión hipostática</b> (de la palabra griega para «persona»).
              </div>
              <Citas citas={P2.citas} />
              <Ejemplo>{P2.ejemplo}</Ejemplo>
              <Errores items={P2.errores} />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

/** Pregunta 3: conversación socrática */
function EscenaP3({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [msgs, setMsgs] = useState<{ from: "bot" | "yo"; text: string; ok?: boolean }[]>([{ from: "bot", text: P3.chat[0].pregunta }]);
  const [idx, setIdx] = useState(0);
  const [busy, setBusy] = useState(false);
  const done = idx >= P3.chat.length;
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (done) onReady();
  }, [done, onReady]);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs.length]);

  const answer = (o: Opcion) => {
    if (busy) return;
    setBusy(true);
    setMsgs((m) => [...m, { from: "yo", text: o.texto }]);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: o.eco, ok: o.ok }]);
      setTimeout(() => {
        const next = idx + 1;
        if (next < P3.chat.length) setMsgs((m) => [...m, { from: "bot", text: P3.chat[next].pregunta }]);
        setIdx(next);
        setBusy(false);
      }, 900);
    }, 600);
  };

  return (
    <div>
      <Kicker>Pregunta 3 de 3</Kicker>
      <div className="mt-4 rounded-3xl bg-white p-5 text-[#0f2547]">
        <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#1d4e8a]">❓ La pregunta</p>
        <p className="mt-1 font-display text-[1.35em] font-semibold leading-snug">{P3.pregunta}</p>
      </div>
      <Conversen group={group}>{P3.conversen}</Conversen>
      <p className="mt-5 text-[0.85em] font-semibold text-white/70">Respondamos con unas preguntas fáciles:</p>
      <div className="mt-2 space-y-2" aria-live="polite">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex ${m.from === "yo" ? "justify-end" : "justify-start"}`}
          >
            <p
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed ${
                m.from === "yo" ? "rounded-br-md bg-[#ffd36e] text-[#3b2600]" : m.ok === false ? "rounded-bl-md bg-white/10" : "rounded-bl-md bg-[#1d4e8a]"
              }`}
            >
              {m.text}
            </p>
          </motion.div>
        ))}
        {busy && <p className="pl-2 text-white/50">escribiendo…</p>}
        <div ref={end} />
      </div>
      {!done && !busy && (
        <div className="mt-3 flex flex-wrap justify-end gap-2">
          {P3.chat[idx].opciones.map((o) => (
            <button
              key={o.texto}
              type="button"
              onClick={() => answer(o)}
              className="rounded-full border-2 border-[#ffd36e]/70 px-4 py-2 font-semibold text-[#ffd36e] transition hover:bg-[#ffd36e]/15"
            >
              {o.texto}
            </button>
          ))}
        </div>
      )}
      {done && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mt-5 rounded-3xl bg-gradient-to-br from-[#ffd36e] to-[#f0a81f] p-5 text-[#3b2600]">
            <p className="font-display text-[1.4em] font-bold leading-snug">Una madre es madre de alguien, no de algo.</p>
            <p className="mt-1 leading-relaxed">
              María no le dio a Jesús su divinidad, pero es madre de la Persona de Jesús. Y esa Persona es el Hijo eterno de Dios. Por eso es, de verdad, <b>Madre de Dios</b>.
            </p>
          </div>
          <p className="mt-3 rounded-2xl bg-white/[0.06] p-3 text-[0.85em] leading-relaxed text-white/75">⚠️ {P3.limite}</p>
          <Citas citas={P3.citas} />
          <Errores items={[P3.error]} />
        </motion.div>
      )}
    </div>
  );
}

/** ¿Fiel o herejía? Tarjetas para deslizar */
function JuegoTarjetas({ group, onDone }: { group: boolean; onDone: (ok: number, total: number) => void }) {
  const cards = useMemo(() => TARJETAS, []);
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(0);
  const [res, setRes] = useState<{ right: boolean } | null>(null);
  const [burst, setBurst] = useState(0);
  const finished = i >= cards.length;
  const card = cards[i];
  const doneRef = useRef(false);

  useEffect(() => {
    if (finished && !doneRef.current) {
      doneRef.current = true;
      onDone(ok, cards.length);
      if (ok >= cards.length - 2) setBurst((b) => b + 1);
    }
  }, [finished, ok, cards.length, onDone]);

  const choose = (fiel: boolean) => {
    if (res || !card) return;
    const right = fiel === card.fiel;
    if (right) setOk((n) => n + 1);
    setRes({ right });
  };

  return (
    <div>
      <Confetti burst={burst} />
      <Kicker>Juego</Kicker>
      <Titulo>¿Fiel o herejía?</Titulo>
      <Parrafo>
        Escuchamos muchas frases sobre Jesús y María. ¿Cuáles son fieles a la fe de la Iglesia? {group ? "Voten primero en comunidad: 👍 fiel o 👎 herejía." : "Desliza la tarjeta o usa los botones."}
      </Parrafo>
      {!finished ? (
        <>
          <p className="mt-4 text-center text-[0.85em] text-white/60">
            Tarjeta {i + 1} de {cards.length} · aciertos: <b className="text-[#ffd36e]">{ok}</b>
          </p>
          <div className="relative mx-auto mt-3 h-64 max-w-sm">
            <AnimatePresence>
              <motion.div
                key={i}
                drag={res ? false : "x"}
                dragSnapToOrigin
                dragElastic={0.7}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 90) choose(true);
                  else if (info.offset.x < -90) choose(false);
                }}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, x: res?.right ? 200 : -200, rotate: res?.right ? 12 : -12 }}
                className={`absolute inset-0 grid cursor-grab touch-none place-items-center rounded-3xl p-6 text-center shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] active:cursor-grabbing ${
                  res ? (res.right ? "bg-[#e6f7ee] text-[#0f3d26]" : "bg-[#fde8e8] text-[#5a1520]") : "bg-white text-[#0f2547]"
                }`}
              >
                <div>
                  <p className="font-display text-[1.35em] font-semibold leading-snug">«{card.frase}»</p>
                  {res && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                      <p className="text-[1.1em] font-bold">
                        {res.right ? "¡Bien! " : "¡Uy! "}
                        {card.fiel ? "Es fiel ✅" : "No es fiel ❌"}
                      </p>
                      <p className="mt-1 text-[0.95em] leading-relaxed">{card.porque}</p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          {!res ? (
            <div className="mx-auto mt-4 grid max-w-sm grid-cols-2 gap-3">
              <FiestaButton tone="red" onClick={() => choose(false)}>
                <ThumbsDown className="h-5 w-5" aria-hidden="true" /> Herejía
              </FiestaButton>
              <FiestaButton tone="blue" onClick={() => choose(true)} className="!bg-none !bg-[#2fa36b] !shadow-[0_4px_0_#1b6b44]">
                <ThumbsUp className="h-5 w-5" aria-hidden="true" /> Fiel
              </FiestaButton>
            </div>
          ) : (
            <div className="mx-auto mt-4 max-w-sm">
              <FiestaButton
                tone="white"
                className="w-full"
                onClick={() => {
                  setRes(null);
                  setI((n) => n + 1);
                }}
              >
                {i + 1 < cards.length ? "Siguiente tarjeta" : "Ver mi resultado"}
              </FiestaButton>
            </div>
          )}
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-6 rounded-3xl bg-white p-6 text-center text-[#0f2547]">
          <p className="text-5xl" aria-hidden="true">
            {ok >= cards.length - 2 ? "🏆" : ok >= cards.length / 2 ? "👏" : "📖"}
          </p>
          <p className="mt-2 font-display text-[1.6em] font-bold">
            {ok} de {cards.length}
          </p>
          <p className="mt-1">
            {ok >= cards.length - 2
              ? "¡Ya sabes distinguir la fe de la Iglesia de las imitaciones!"
              : "¡Bien! Ahora ya conoces estos errores; vuelve a mirar los que fallaste cuando quieras."}
          </p>
        </motion.div>
      )}
    </div>
  );
}

/** Arma la conclusión en orden */
function Razonamiento({ group, onReady }: { group: boolean; onReady: () => void }) {
  const order = useMemo(() => [2, 0, 1], []);
  const [placed, setPlaced] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [burst, setBurst] = useState(0);
  const done = placed.length === RAZONAMIENTO.length;
  useEffect(() => {
    if (done) {
      setBurst((b) => b + 1);
      onReady();
    }
  }, [done, onReady]);
  const tap = (k: number) => {
    if (k === placed.length) setPlaced((p) => [...p, k]);
    else {
      setWrong(k);
      setTimeout(() => setWrong(null), 600);
    }
  };
  return (
    <div>
      <Confetti burst={burst} />
      <Kicker>Todo en tres pasos</Kicker>
      <Titulo>Arma la conclusión</Titulo>
      <Parrafo>Toca las piezas en el orden correcto para formar el razonamiento de la Iglesia.{group ? " Que alguien de la comunidad pase a tocarlas." : ""}</Parrafo>
      <div className="mt-5 space-y-2">
        {RAZONAMIENTO.map((_, slot) => {
          const k = placed[slot];
          return (
            <div
              key={slot}
              className={`flex min-h-16 items-center gap-3 rounded-2xl border-2 border-dashed p-3 ${
                k !== undefined ? "border-transparent bg-[#ffd36e] text-[#3b2600]" : "border-white/25"
              }`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-bold ${k !== undefined ? "bg-[#3b2600] text-[#ffd36e]" : "bg-white/10"}`}>
                {slot + 1}
              </span>
              {k !== undefined && (
                <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className={`font-semibold ${slot === 2 ? "font-display text-[1.15em]" : ""}`}>
                  {RAZONAMIENTO[k]}
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
      {!done && (
        <div className="mt-5 space-y-2">
          {order
            .filter((k) => !placed.includes(k))
            .map((k) => (
              <motion.button
                key={k}
                type="button"
                layout
                onClick={() => tap(k)}
                animate={wrong === k ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                className="w-full rounded-2xl bg-white p-4 text-left font-semibold text-[#0f2547] shadow-lg"
              >
                {RAZONAMIENTO[k]}
              </motion.button>
            ))}
          {wrong !== null && <p className="text-center text-[0.85em] text-[#ffd36e]">Esa va después. ¿Qué tiene que ir primero?</p>}
        </div>
      )}
      {done && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 rounded-2xl bg-white/[0.07] p-4 leading-relaxed">
          Así de sencillo y así de profundo. Llamar a María «Madre de Dios» no es exagerar: es decir la verdad sobre <b>Jesús</b>.
        </motion.p>
      )}
    </div>
  );
}

function Venerar({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [seen, setSeen] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (seen.size === 2) onReady();
  }, [seen, onReady]);
  return (
    <div>
      <Kicker>Una duda frecuente</Kicker>
      <Titulo>Si es Madre de Dios… ¿es una diosa?</Titulo>
      <Parrafo>¡No! Toca las dos tarjetas para ver la diferencia.</Parrafo>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {(["adorar", "venerar"] as const).map((k) => {
          const on = seen.has(k);
          const c = VENERAR[k];
          return (
            <motion.button
              key={k}
              type="button"
              onClick={() => setSeen((s) => new Set(s).add(k))}
              className="relative h-56 [perspective:1000px]"
              aria-expanded={on}
            >
              <motion.div
                className="absolute inset-0 [transform-style:preserve-3d]"
                initial={false}
                animate={{ rotateY: on ? 180 : 0 }}
                transition={{ duration: 0.6 }}
              >
                <div
                  className={`absolute inset-0 grid place-items-center rounded-3xl p-5 text-center [backface-visibility:hidden] ${
                    k === "adorar" ? "bg-gradient-to-br from-[#ffd36e] to-[#f0a81f] text-[#3b2600]" : "bg-gradient-to-br from-[#5b8dd6] to-[#1d4e8a]"
                  }`}
                >
                  <div>
                    <p className="text-5xl" aria-hidden="true">
                      {k === "adorar" ? "🙌" : "💐"}
                    </p>
                    <p className="mt-2 font-display text-[1.35em] font-bold">{c.titulo}</p>
                    <p className="mt-1 text-[0.8em] opacity-80">Toca para ver</p>
                  </div>
                </div>
                <div className="absolute inset-0 grid place-items-center rounded-3xl bg-white p-5 text-center text-[#0f2547] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div>
                    <p className="font-display text-[1.15em] font-bold">{c.titulo}</p>
                    <p className="mt-2 text-[0.92em] leading-relaxed">{c.texto}</p>
                  </div>
                </div>
              </motion.div>
            </motion.button>
          );
        })}
      </div>
      {seen.size === 2 && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 rounded-2xl bg-white/[0.07] p-4 leading-relaxed">
          Como en el ícono, María siempre señala a su Hijo. Quien ama de verdad a María termina más cerca de Jesús.
        </motion.p>
      )}
      {group && seen.size === 2 && <Conversen group>¿Alguna vez les dijeron que los católicos «adoran» a María? ¿Cómo lo explicarían ahora?</Conversen>}
    </div>
  );
}

function Cierre({
  group,
  score,
  onReady,
  onFinished,
}: {
  group: boolean;
  score: { ok: number; total: number } | null;
  onReady: () => void;
  onFinished?: () => void;
}) {
  const [prayed, setPrayed] = useState(false);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [points, setPoints] = useState(0);
  const [err, setErr] = useState("");
  const [auth, setAuth] = useState(false);
  const [burst, setBurst] = useState(0);
  const [fuentes, setFuentes] = useState(false);

  const save = async () => {
    setState("saving");
    try {
      const r = await completeLesson(SLUG, score?.ok ?? 0, score?.total ?? TARJETAS.length);
      setPoints(r.points);
      setState("saved");
      setBurst((b) => b + 1);
      onFinished?.();
    } catch (e) {
      setErr(errorMessage(e));
      setState("error");
    }
  };

  const amen = () => {
    setPrayed(true);
    onReady();
    if (!group && hasSession()) void save();
    else setBurst((b) => b + 1);
  };

  return (
    <div>
      <Confetti burst={burst} />
      <Kicker>Para terminar</Kicker>
      <Titulo>Recemos a la Madre de Dios</Titulo>
      <p className="mt-2 text-[0.9em] text-white/70">{ORACION.nota}</p>
      <div className="relative mt-5 overflow-hidden rounded-3xl bg-gradient-to-b from-[#fff8e6] to-[#f7e6bd] p-6 text-center text-[#3b2600] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]">
        <div className="mx-auto h-28 w-24 overflow-hidden rounded-2xl ring-2 ring-[#d9a63a]">
          <div className="relative" style={{ width: "100%", height: "100%" }}>
            <IconoArte />
          </div>
        </div>
        <p className="mt-4 font-display text-[1.4em] font-bold">{ORACION.titulo}</p>
        <p className="mt-2 font-display text-[1.12em] italic leading-relaxed">{ORACION.texto}</p>
        {!prayed && (
          <FiestaButton className="mt-5" onClick={amen}>
            Amén 🙏
          </FiestaButton>
        )}
      </div>

      {prayed && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mt-6 rounded-3xl bg-white/[0.07] p-5">
            <p className="font-display text-[1.25em] font-semibold text-[#ffd36e]">Lo que me llevo</p>
            <ul className="mt-2 space-y-2">
              {ME_LLEVO.map((t) => (
                <li key={t} className="flex gap-2 leading-relaxed">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#7fe0ae]" strokeWidth={3} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {group ? (
            <div className="mt-4 rounded-3xl border border-[#ffd36e]/50 bg-[#ffd36e]/10 p-5">
              <p className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#ffd36e]">
                <MessagesSquare className="h-5 w-5" aria-hidden="true" /> Para conversar en comunidad
              </p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed">
                {CONVERSEN_FINAL.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </div>
          ) : (
            <div className="mt-4 rounded-3xl bg-white p-5 text-center text-[#0f2547]" role="status">
              {state === "saved" ? (
                <>
                  <p className="text-4xl" aria-hidden="true">🎉</p>
                  <p className="mt-1 font-display text-[1.3em] font-bold">¡Formación completada!</p>
                  <p className="mt-1">{points > 0 ? `Sumaste +${points} puntos.` : "Ya la habías completado antes: tu avance quedó guardado."}</p>
                </>
              ) : state === "saving" ? (
                <p>Guardando tu avance…</p>
              ) : state === "error" ? (
                <>
                  <p>{err}</p>
                  <FiestaButton tone="blue" className="mt-3" onClick={save}>
                    Intentar de nuevo
                  </FiestaButton>
                </>
              ) : (
                <>
                  <p className="font-display text-[1.2em] font-bold">¡Terminaste la formación! 🎉</p>
                  <p className="mt-1">Inicia sesión o regístrate para guardarla y sumar tus puntos.</p>
                  <FiestaButton tone="blue" className="mt-3" onClick={() => setAuth(true)}>
                    Guardar y sumar puntos
                  </FiestaButton>
                </>
              )}
            </div>
          )}

          <Profundizar className="mt-5" />

          <button
            type="button"
            onClick={() => setFuentes((f) => !f)}
            className="mt-5 flex w-full items-center justify-between rounded-2xl bg-white/[0.05] px-4 py-3 text-left text-[0.9em] font-semibold text-white/80"
            aria-expanded={fuentes}
          >
            📚 Fuentes de esta formación
            <ChevronDown className={`h-4 w-4 transition ${fuentes ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          {fuentes && (
            <ul className="mt-2 list-disc space-y-1 pl-6 text-[0.85em] text-white/75">
              {FUENTES.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
        </motion.div>
      )}
      <AuthDialog
        open={auth}
        onClose={() => setAuth(false)}
        onDone={() => {
          setAuth(false);
          void save();
        }}
        joinTitle="Guarda tu formación"
      />
    </div>
  );
}
