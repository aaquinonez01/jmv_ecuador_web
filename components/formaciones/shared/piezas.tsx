"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Check, ChevronDown, MessagesSquare, ThumbsDown, ThumbsUp } from "lucide-react";
import { Confetti, FiestaButton } from "@/components/fiestas/ui";
import AuthDialog from "@/components/fiestas/AuthDialog";
import { errorMessage, hasSession } from "@/lib/fiestas/api";
import { completeLesson } from "@/lib/formaciones/api";
import { SiguienteEstacion } from "./NavRuta";
import Profundizar from "./Profundizar";
import type { Cita, ErrorDoctrinal, Opcion, Oracion, PasoChat, Recurso, Tarjeta } from "./tipos";

// Piezas que comparten todas las formaciones interactivas: textos, citas, preguntas,
// pausas de silencio, chat, juego de tarjetas, razonamiento y cierre con puntos.

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="pt-4 text-xs font-bold uppercase tracking-[0.22em] text-[#ffd36e]">{children}</p>;
}

export function Titulo({ children }: { children: ReactNode }) {
  return <h2 className="mt-1 font-display text-[1.75em] font-semibold leading-tight text-balance">{children}</h2>;
}

export function Parrafo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-3 leading-relaxed text-white/85 ${className}`}>{children}</p>;
}

/** Pregunta para conversar (en reunión) o para pensar (en el celular) */
export function Conversen({ group, children }: { group: boolean; children: ReactNode }) {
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

export function Citas({ citas }: { citas: Cita[] }) {
  return (
    <div className="mt-5 space-y-3">
      {citas.map((c, i) => (
        <motion.figure
          key={c.fuente + c.texto}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="rounded-2xl border-l-4 border-[#ffd36e] bg-white/[0.07] p-4"
        >
          <blockquote className="font-display text-[1.05em] leading-relaxed">
            {c.antes && <span className="text-white/75">{c.antes} </span>}
            <span className="italic">«{c.texto}»</span>
          </blockquote>
          <figcaption className="mt-2 flex items-center gap-1.5 text-[0.8em] font-semibold text-[#ffd36e]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {c.fuente}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

export function Ejemplo({ children, titulo = "💡 Un ejemplo" }: { children: ReactNode; titulo?: string }) {
  return (
    <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#2fa36b]/25 to-[#2fa36b]/5 p-4 ring-1 ring-[#2fa36b]/40">
      <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#7fe0ae]">{titulo}</p>
      <p className="mt-1 leading-relaxed">{children}</p>
    </div>
  );
}

/** Errores frecuentes: tarjetas que se abren */
export function Errores({ items, titulo = "⚠️ Cuidado con estos errores antiguos · tócalos" }: { items: ErrorDoctrinal[]; titulo?: string }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  return (
    <div className="mt-5">
      <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#ff9b9b]">{titulo}</p>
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

/** Tarjeta blanca con la pregunta del tema */
export function Pregunta({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 rounded-3xl bg-white p-5 text-[#0f2547] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
      <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#1d4e8a]">❓ La pregunta</p>
      <p className="mt-1 font-display text-[1.35em] font-semibold leading-snug">{children}</p>
    </div>
  );
}

/** Pregunta con opciones: primero responde, luego se explica */
export function Encuesta({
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
      <Pregunta>{pregunta}</Pregunta>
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

/** Pausa de silencio con respiración guiada. `art`: imagen redonda en lugar de la luz que respira */
export function Pausa({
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
  art?: ReactNode;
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
          <div className="relative h-36 w-36 overflow-hidden rounded-full ring-2 ring-[#ffd36e]/60">{art}</div>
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

/** Conversación con preguntas fáciles; al terminar muestra `children` */
export function Chat({
  kicker,
  pregunta,
  conversen,
  pasos,
  group,
  onReady,
  children,
}: {
  kicker: string;
  pregunta: string;
  conversen: string;
  pasos: PasoChat[];
  group: boolean;
  onReady: () => void;
  children?: ReactNode;
}) {
  const [msgs, setMsgs] = useState<{ from: "bot" | "yo"; text: string; ok?: boolean }[]>([{ from: "bot", text: pasos[0].pregunta }]);
  const [idx, setIdx] = useState(0);
  const [busy, setBusy] = useState(false);
  const done = idx >= pasos.length;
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
        if (next < pasos.length) setMsgs((m) => [...m, { from: "bot", text: pasos[next].pregunta }]);
        setIdx(next);
        setBusy(false);
      }, 900);
    }, 600);
  };

  return (
    <div>
      <Kicker>{kicker}</Kicker>
      <Pregunta>{pregunta}</Pregunta>
      <Conversen group={group}>{conversen}</Conversen>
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
          {pasos[idx].opciones.map((o) => (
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
      {done && children && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {children}
        </motion.div>
      )}
    </div>
  );
}

/** Conclusión destacada en dorado */
export function Conclusion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="mt-5 rounded-3xl bg-gradient-to-br from-[#ffd36e] to-[#f0a81f] p-5 text-[#3b2600]">
      <p className="font-display text-[1.4em] font-bold leading-snug">{titulo}</p>
      <p className="mt-1 leading-relaxed">{children}</p>
    </div>
  );
}

/** ¿Fiel o herejía? Tarjetas para deslizar */
export function JuegoTarjetas({
  cards,
  intro,
  group,
  onDone,
}: {
  cards: Tarjeta[];
  intro: string;
  group: boolean;
  onDone: (ok: number, total: number) => void;
}) {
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
        {intro} {group ? "Voten primero en comunidad: 👍 fiel o 👎 herejía." : "Desliza la tarjeta o usa los botones."}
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

/** Arma la conclusión tocando las piezas en orden. `orden`: cómo se muestran las piezas desordenadas */
export function Razonamiento({
  piezas,
  orden,
  kicker,
  final,
  group,
  onReady,
}: {
  piezas: string[];
  orden: number[];
  kicker: string;
  final: ReactNode;
  group: boolean;
  onReady: () => void;
}) {
  const [placed, setPlaced] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [burst, setBurst] = useState(0);
  const done = placed.length === piezas.length;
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
  const last = piezas.length - 1;
  return (
    <div>
      <Confetti burst={burst} />
      <Kicker>{kicker}</Kicker>
      <Titulo>Arma la conclusión</Titulo>
      <Parrafo>Toca las piezas en el orden correcto para formar el razonamiento de la Iglesia.{group ? " Que alguien de la comunidad pase a tocarlas." : ""}</Parrafo>
      <div className="mt-5 space-y-2">
        {piezas.map((_, slot) => {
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
                <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className={`font-semibold ${slot === last ? "font-display text-[1.15em]" : ""}`}>
                  {piezas[k]}
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
      {!done && (
        <div className="mt-5 space-y-2">
          {orden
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
                {piezas[k]}
              </motion.button>
            ))}
          {wrong !== null && <p className="text-center text-[0.85em] text-[#ffd36e]">Esa va después. ¿Qué tiene que ir primero?</p>}
        </div>
      )}
      {done && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 rounded-2xl bg-white/[0.07] p-4 leading-relaxed">
          {final}
        </motion.p>
      )}
    </div>
  );
}

/** Oración final, lo que me llevo, puntos, «Sigue profundizando» y fuentes */
export function Cierre({
  slug,
  titulo = "Recemos juntos",
  group,
  score,
  totalCards,
  oracion,
  imagen,
  meLlevo,
  conversen,
  recursos,
  fuentes,
  onReady,
  onFinished,
}: {
  slug: string;
  titulo?: string;
  group: boolean;
  score: { ok: number; total: number } | null;
  totalCards: number;
  oracion: Oracion;
  imagen: ReactNode;
  meLlevo: string[];
  conversen: string[];
  recursos: Recurso[];
  fuentes: string[];
  onReady: () => void;
  onFinished?: () => void;
}) {
  const [prayed, setPrayed] = useState(false);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [points, setPoints] = useState(0);
  const [err, setErr] = useState("");
  const [auth, setAuth] = useState(false);
  const [burst, setBurst] = useState(0);
  const [verFuentes, setVerFuentes] = useState(false);

  const save = async () => {
    setState("saving");
    try {
      const r = await completeLesson(slug, score?.ok ?? 0, score?.total ?? totalCards);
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
      <Titulo>{titulo}</Titulo>
      <p className="mt-2 text-[0.9em] text-white/70">{oracion.nota}</p>
      <div className="relative mt-5 overflow-hidden rounded-3xl bg-gradient-to-b from-[#fff8e6] to-[#f7e6bd] p-6 text-center text-[#3b2600] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]">
        <div className="mx-auto h-28 w-24 overflow-hidden rounded-2xl ring-2 ring-[#d9a63a]">{imagen}</div>
        <p className="mt-4 font-display text-[1.4em] font-bold">{oracion.titulo}</p>
        {oracion.texto.map((t) => (
          <p key={t} className="mt-2 font-display text-[1.12em] italic leading-relaxed">
            {t}
          </p>
        ))}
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
              {meLlevo.map((t) => (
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
                {conversen.map((q) => (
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

          <div className="mt-5">
            <SiguienteEstacion slug={slug} compacto />
          </div>

          <Profundizar slug={slug} recursos={recursos} className="mt-5" />

          <button
            type="button"
            onClick={() => setVerFuentes((f) => !f)}
            className="mt-5 flex w-full items-center justify-between rounded-2xl bg-white/[0.05] px-4 py-3 text-left text-[0.9em] font-semibold text-white/80"
            aria-expanded={verFuentes}
          >
            📚 Fuentes de esta formación
            <ChevronDown className={`h-4 w-4 transition ${verFuentes ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          {verFuentes && (
            <ul className="mt-2 list-disc space-y-1 pl-6 text-[0.85em] text-white/75">
              {fuentes.map((f) => (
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
