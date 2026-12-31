"use client";
// «¿Sabías que…?»: nubes de pensamiento que salen de la cabeza del personaje.
// Cada nube se toca para descubrir la curiosidad.

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Personaje, { PERSONAJES, type PersonajeId } from "./Personaje";

/** Silueta de nube (se estira con la tarjeta) */
function Nube({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 170" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M58 150 C22 150 8 120 24 98 C4 80 18 44 52 46 C58 16 100 6 124 26 C142 2 190 4 204 32 C238 18 280 40 272 76 C298 90 294 138 258 146 C250 166 210 168 196 154 C176 170 130 170 112 156 C96 168 66 166 58 150 Z"
        className="fill-surface-raised stroke-(--cat)/45"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function SabiasQue({ items, personaje }: { items: string[]; personaje: PersonajeId }) {
  const reduce = useReducedMotion();
  const [vistos, setVistos] = useState<Set<number>>(() => new Set());
  const todos = vistos.size === items.length;
  const nombre = PERSONAJES[personaje].nombre;

  return (
    <section aria-labelledby="sabias-title" className="relative">
      <div className="flex items-end gap-3">
        <motion.div
          aria-hidden="true"
          className="relative w-24 shrink-0 sm:w-28"
          animate={reduce ? undefined : { rotate: [0, -2, 0, 2, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Personaje id={personaje} animo={todos ? "feliz" : "piensa"} className="h-auto w-full" />
          {/* Burbujitas que suben de la cabeza */}
          {[0, 1, 2].map((k) => (
            <motion.span
              key={k}
              className="absolute rounded-full border-2 border-(--cat)/45 bg-surface-raised"
              style={{ width: 8 + k * 5, height: 8 + k * 5, right: -6 - k * 12, top: 10 - k * 14 }}
              animate={reduce ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.25 }}
            />
          ))}
        </motion.div>
        <div className="pb-3">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-(--cat)">{nombre} se pregunta…</p>
          <h2 id="sabias-title" className="font-display text-3xl font-semibold leading-tight text-fg sm:text-4xl">
            ¿Sabías que…?
          </h2>
          <p className="mt-1 text-sm text-fg-muted" aria-live="polite">
            {todos ? "¡Las descubriste todas! Ya sabes más que muchos 😎" : `Toca cada nube para descubrirla · ${vistos.size}/${items.length}`}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {items.map((txt, k) => {
          const abierta = vistos.has(k);
          return (
            <motion.button
              key={k}
              type="button"
              onClick={() => setVistos((s) => new Set(s).add(k))}
              aria-expanded={abierta}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (k % 2) * 0.12 }}
              whileTap={{ scale: 0.97 }}
              className="relative mx-auto min-h-48 w-full max-w-[360px] text-center"
            >
              <motion.span
                className="absolute inset-0"
                animate={reduce || abierta ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 3 + (k % 3) * 0.5, repeat: Infinity }}
              >
                <Nube className="h-full w-full drop-shadow-[0_8px_18px_rgba(15,37,71,0.12)]" />
              </motion.span>
              {/* Margen amplio: la silueta de la nube se come los bordes, el texto queda siempre dentro */}
              <span className="relative flex min-h-48 flex-col items-center justify-center px-[15%] py-11">
                <AnimatePresence mode="wait" initial={false}>
                  {abierta ? (
                    <motion.span
                      key="a"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className={`font-medium leading-snug text-fg ${txt.length > 90 ? "text-[15px]" : "text-base sm:text-[17px]"}`}
                    >
                      {txt}
                    </motion.span>
                  ) : (
                    <motion.span key="c" exit={{ opacity: 0, scale: 0.8 }} className="flex flex-col items-center gap-1">
                      <span className="text-4xl" aria-hidden>
                        {["💡", "🤯", "✨", "👀", "🔎", "⭐"][k % 6]}
                      </span>
                      <span className="font-display text-xl font-semibold text-fg">Curiosidad {k + 1}</span>
                      <span className="text-sm font-semibold text-(--cat)">Toca para descubrir</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
