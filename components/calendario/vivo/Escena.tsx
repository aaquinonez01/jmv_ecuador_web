"use client";
// La historia del día como una escena de cómic: Vale y Mati de pie y, arriba, UNA nube
// con una frase corta de quien habla. Se toca para seguir. Las mini preguntas salen en la
// misma nube y se responden tocando nubecitas.

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Linea } from "@/lib/calendario-vivo";
import Personaje, { PERSONAJES, type PersonajeId } from "./Personaje";

const MAX = 90;

/** Parte una frase larga en trozos cortos (por oraciones; si no, por comas o dos puntos) */
function trocear(texto: string): string[] {
  if (texto.length <= MAX) return [texto];
  const frases = texto.match(/[^.!?]+[.!?]+["»”)]*\s*|[^.!?]+$/g)?.map((f) => f.trim()) ?? [texto];
  const out: string[] = [];
  for (const f of frases) {
    if (f.length <= MAX) {
      const last = out[out.length - 1];
      if (last && (last + " " + f).length <= MAX) out[out.length - 1] = `${last} ${f}`;
      else out.push(f);
      continue;
    }
    // Una sola oración muy larga: por «:» o «,»
    let buf = "";
    for (const part of f.split(/(?<=[:,])\s+/)) {
      if (buf && (buf + " " + part).length > MAX) {
        out.push(buf);
        buf = part;
      } else buf = buf ? `${buf} ${part}` : part;
    }
    if (buf) out.push(buf);
  }
  return out;
}

/** Silueta de nube (blanca), se estira con su caja */
function NubeForma({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M58 150 C22 150 8 120 24 98 C4 80 18 44 52 46 C58 16 100 6 124 26 C142 2 190 4 204 32 C238 18 280 40 272 76 C298 90 294 138 258 146 C250 166 210 168 196 154 C176 170 130 170 112 156 C96 168 66 166 58 150 Z"
        fill="#ffffff"
        stroke="#cfe0f5"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

type Paso =
  | { tipo: "msg"; quien: PersonajeId; texto: string }
  | { tipo: "quiz"; pregunta: string; opciones: string[]; correcta: number };

export default function Escena({ lineas, izquierda }: { lineas: Linea[]; izquierda: PersonajeId }) {
  const reduce = useReducedMotion();
  const derecha: PersonajeId = izquierda === "vale" ? "mati" : "vale";
  const pasos = useMemo<Paso[]>(
    () => lineas.flatMap((l): Paso[] => (l.tipo === "quiz" ? [l] : trocear(l.texto).map((t) => ({ tipo: "msg", quien: l.quien, texto: t })))),
    [lineas],
  );
  const [i, setI] = useState(0);
  const [resp, setResp] = useState<number | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const paso = pasos[i];
  const fin = i >= pasos.length;
  const habla: PersonajeId | null = paso?.tipo === "msg" ? paso.quien : null;
  const totalQuiz = pasos.filter((p) => p.tipo === "quiz").length;
  const raiz = useRef<HTMLDivElement>(null);
  const visible = useInView(raiz, { margin: "-80px" });

  // Avanza solo mientras sigue la conversación del que cuenta; solo se toca cuando le toca
  // al otro personaje (o hay que responder una pregunta)
  const sig = pasos[i + 1];
  const auto = paso?.tipo === "msg" && !!sig && !(sig.tipo === "msg" && sig.quien === derecha);
  const espera = paso?.tipo === "msg" ? Math.min(7000, 1600 + paso.texto.length * 42) : 0;
  useEffect(() => {
    if (!auto || !visible) return;
    const t = setTimeout(() => setI((v) => v + 1), espera);
    return () => clearTimeout(t);
  }, [auto, visible, espera, i]);

  const seguir = () => {
    if (!paso) return;
    if (paso.tipo === "quiz" && resp === null) return;
    setResp(null);
    setI((v) => v + 1);
  };
  const responder = (k: number) => {
    if (paso?.tipo !== "quiz" || resp !== null) return;
    setResp(k);
    if (k === paso.correcta) setAciertos((a) => a + 1);
  };
  const reiniciar = () => {
    setI(0);
    setResp(null);
    setAciertos(0);
  };

  // La colita de la nube apunta a quien habla
  const lado = habla === izquierda ? "izq" : habla === derecha ? "der" : "centro";

  return (
    <div ref={raiz} className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#0f2547] via-[#1d4e8a] to-[#4f8fe0] px-3 pb-4 pt-5 shadow-card-lg sm:px-6">
      {/* Estrellitas */}
      {[
        [8, 10], [22, 5], [78, 8], [90, 16], [55, 4], [36, 14], [68, 20], [14, 26],
      ].map(([l, t], k) => (
        <span key={k} aria-hidden className="absolute h-1 w-1 rounded-full bg-white/70" style={{ left: `${l}%`, top: `${t}%` }} />
      ))}

      {/* La nube */}
      <div className="relative mx-auto min-h-[12.5rem] max-w-[400px]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.button
            key={`${i}-${resp ?? "x"}`}
            type="button"
            onClick={seguir}
            disabled={fin || (paso?.tipo === "quiz" && resp === null)}
            initial={reduce ? false : { opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="relative block w-full text-center disabled:cursor-default"
            aria-label={paso?.tipo === "msg" ? `${PERSONAJES[paso.quien].nombre}: ${paso.texto}. Toca para seguir` : undefined}
          >
            <NubeForma className="absolute inset-0 h-full w-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.25)]" />
            {auto && visible && !reduce && (
              <span aria-hidden className="absolute bottom-[18%] left-[30%] right-[30%] h-1 overflow-hidden rounded-full bg-[#cfe0f5]">
                <motion.span className="block h-full bg-[#2f6fbf]" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: espera / 1000, ease: "linear" }} />
              </span>
            )}
            <span className="relative flex min-h-[12.5rem] flex-col items-center justify-center px-[15%] py-10 text-[#0f2547]">
              {fin ? (
                <>
                  <span className="text-4xl" aria-hidden>
                    🎉
                  </span>
                  <span className="mt-1 font-display text-2xl font-semibold">¡Fin de la historia!</span>
                  {totalQuiz > 0 && (
                    <span className="mt-1 text-sm font-semibold text-[#1d4e8a]">
                      Acertaste {aciertos} de {totalQuiz} 🧠
                    </span>
                  )}
                </>
              ) : paso.tipo === "msg" ? (
                <>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2f6fbf]">{PERSONAJES[paso.quien].nombre}</span>
                  <span className="mt-1 text-lg font-semibold leading-snug sm:text-xl">{paso.texto}</span>
                </>
              ) : resp === null ? (
                <>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#b7791f]">🧠 Pregunta rápida</span>
                  <span className="mt-1 text-lg font-semibold leading-snug">{paso.pregunta}</span>
                </>
              ) : (
                <>
                  <span className="text-4xl" aria-hidden>
                    {resp === paso.correcta ? "🎉" : "😉"}
                  </span>
                  <span className="mt-1 text-lg font-semibold leading-snug">
                    {resp === paso.correcta ? "¡Exacto!" : "¡Casi! Era:"}
                  </span>
                  <span className="text-base font-medium leading-snug text-[#1d4e8a]">{paso.opciones[paso.correcta]}</span>
                </>
              )}
            </span>
          </motion.button>
        </AnimatePresence>
        {/* Burbujitas hacia quien habla */}
        {!fin && (
          <span
            aria-hidden
            className={cn(
              "absolute -bottom-6 flex flex-col items-center gap-1 transition-all duration-300",
              lado === "izq" ? "left-[22%]" : lado === "der" ? "right-[22%]" : "left-1/2 -translate-x-1/2",
            )}
          >
            <span className="h-3.5 w-3.5 rounded-full bg-white" />
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
        )}
      </div>

      {/* Opciones del quiz: nubecitas */}
      {paso?.tipo === "quiz" && resp === null && (
        <div className="relative mx-auto mt-8 grid max-w-[400px] gap-2">
          {paso.opciones.map((o, k) => (
            <motion.button
              key={k}
              type="button"
              onClick={() => responder(k)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + k * 0.08 }}
              whileTap={{ scale: 0.95 }}
              className="min-h-12 rounded-full bg-white/95 px-4 py-2 text-[15px] font-semibold text-[#0f2547] shadow-[0_4px_0_rgba(15,37,71,0.35)]"
            >
              {o}
            </motion.button>
          ))}
        </div>
      )}

      {/* Vale y Mati */}
      <div className={cn("relative mx-auto flex max-w-[400px] items-end justify-between px-2", paso?.tipo === "quiz" && resp === null ? "mt-4" : "mt-8")}>
        {[izquierda, derecha].map((p) => {
          const activo = habla === p || fin;
          return (
            <motion.div
              key={p}
              className="w-[42%] max-w-[10rem]"
              animate={{ scale: activo ? 1.06 : 0.94, opacity: habla && !activo ? 0.75 : 1, y: activo && !reduce ? [0, -4, 0] : 0 }}
              transition={{ duration: 0.4, y: { duration: 1.2, repeat: activo ? Infinity : 0 } }}
            >
              <Personaje id={p} animo={habla === p ? "habla" : fin || (paso?.tipo === "quiz" && resp !== null) ? "feliz" : paso?.tipo === "quiz" ? "piensa" : "quieto"} saluda={i === 0 && habla === p} className="h-auto w-full" />
              <p className="-mt-1 text-center text-sm font-bold text-white drop-shadow">{PERSONAJES[p].nombre}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Avance */}
      <div className="relative mx-auto mt-3 flex max-w-[400px] items-center justify-between gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20" aria-hidden>
          <div className="h-full rounded-full bg-accent-gold transition-all duration-300" style={{ width: `${(Math.min(i, pasos.length) / pasos.length) * 100}%` }} />
        </div>
        {fin ? (
          <button type="button" onClick={reiniciar} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-bold text-[#0f2547]">
            <RotateCcw className="h-4 w-4" aria-hidden /> Otra vez
          </button>
        ) : (
          <button
            type="button"
            onClick={seguir}
            disabled={paso?.tipo === "quiz" && resp === null}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full px-5 text-sm font-bold shadow-[0_3px_0_#9a6504] disabled:opacity-40",
              auto ? "bg-white/25 text-white shadow-none" : "animate-pulse bg-accent-gold text-[#3b2600]",
            )}
          >
            {sig?.tipo === "msg" && sig.quien === derecha && paso?.tipo !== "quiz" ? `Le toca a ${PERSONAJES[derecha].nombre} 👉` : "Sigue 👉"}
          </button>
        )}
      </div>
    </div>
  );
}
