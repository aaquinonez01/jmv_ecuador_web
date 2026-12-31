"use client";
// La historia del día contada por Vale o Mati: un globo de diálogo por párrafo, que se va
// escribiendo; se toca para avanzar. El texto completo queda también para lectores de pantalla.

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, RotateCcw } from "lucide-react";
import Personaje, { PERSONAJES, type PersonajeId } from "./Personaje";

const VEL = 16; // ms por letra

export default function Narrador({ paragraphs, personaje, saludo }: { paragraphs: string[]; personaje: PersonajeId; saludo: string }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [todo, setTodo] = useState(false);
  const texto = paragraphs[i] ?? "";
  const escribiendo = n < texto.length;
  const ultimo = i === paragraphs.length - 1;
  const nombre = PERSONAJES[personaje].nombre;

  useEffect(() => {
    if (reduce) {
      setN(texto.length);
      return;
    }
    setN(0);
    const t = setInterval(() => setN((v) => (v >= texto.length ? v : v + 2)), VEL);
    return () => clearInterval(t);
  }, [texto, reduce]);

  const avanzar = () => {
    if (escribiendo) return setN(texto.length);
    if (!ultimo) setI((v) => v + 1);
  };

  if (todo) {
    return (
      <div>
        <div className="space-y-5 text-lg leading-relaxed text-fg-soft">
          {paragraphs.map((p, k) => (
            <p key={k}>{p}</p>
          ))}
        </div>
        <button type="button" onClick={() => setTodo(false)} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--cat) underline underline-offset-4">
          Que {nombre} me lo cuente
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Para lectores de pantalla y buscadores: la historia completa */}
      <div className="sr-only">
        {paragraphs.map((p, k) => (
          <p key={k}>{p}</p>
        ))}
      </div>

      <div aria-hidden="true">
        {/* Globo de diálogo */}
        <button
          type="button"
          onClick={avanzar}
          tabIndex={-1}
          className="relative block w-full rounded-[1.75rem] border-2 border-(--cat)/40 bg-surface-raised p-5 text-left shadow-card-lg sm:p-7"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="min-h-[9rem] text-lg leading-relaxed text-fg sm:text-xl"
            >
              {i === 0 && <span className="font-semibold text-(--cat)">{saludo} </span>}
              {texto.slice(0, n)}
              {escribiendo && <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 animate-pulse bg-(--cat)" />}
            </motion.p>
          </AnimatePresence>
          {/* Colita del globo, hacia el personaje */}
          <span className="absolute -bottom-[13px] left-14 h-6 w-6 rotate-45 border-b-2 border-r-2 border-(--cat)/40 bg-surface-raised" />
        </button>
      </div>

      {/* Personaje + controles */}
      <div className="mt-3 flex items-end gap-3">
        <motion.div
          aria-hidden="true"
          className="w-28 shrink-0 sm:w-36"
          animate={reduce ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          <Personaje id={personaje} animo={escribiendo ? "habla" : ultimo ? "feliz" : "quieto"} saluda={i === 0} className="h-auto w-full" />
        </motion.div>
        <div className="flex min-w-0 flex-1 flex-col gap-3 pb-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {paragraphs.map((_, k) => (
              <span key={k} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-(--cat)" : k < i ? "w-2 bg-(--cat)/60" : "w-2 bg-fg-muted/30"}`} />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {i > 0 && (
              <button
                type="button"
                onClick={() => setI((v) => v - 1)}
                aria-label="Volver"
                className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface text-fg shadow-card"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden />
              </button>
            )}
            {!ultimo || escribiendo ? (
              <button
                type="button"
                onClick={avanzar}
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-(--cat) px-5 font-semibold text-white dark:text-[#0b1733] shadow-[0_4px_0_rgba(0,0,0,0.2)] active:translate-y-0.5"
              >
                {escribiendo ? "Saltar" : "Sigue contando"} <ArrowRight className="h-5 w-5" aria-hidden />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setI(0)}
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-line bg-surface px-4 font-semibold text-fg shadow-card"
              >
                <RotateCcw className="h-4 w-4" aria-hidden /> Otra vez
              </button>
            )}
          </div>
          <button type="button" onClick={() => setTodo(true)} className="inline-flex w-fit items-center gap-1.5 text-sm text-fg-muted underline underline-offset-4">
            <BookOpen className="h-4 w-4" aria-hidden /> Leer todo de corrido
          </button>
        </div>
      </div>
    </div>
  );
}
