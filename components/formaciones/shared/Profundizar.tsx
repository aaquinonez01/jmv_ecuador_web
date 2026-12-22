"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, BookmarkCheck, ExternalLink } from "lucide-react";
import { CAMINOS, TIPO_EMOJI, type CaminoId, type Recurso } from "./tipos";

// «Sigue profundizando»: eliges cuánto tiempo tienes y aparecen lecturas, Padres, libros y
// santos para completar la formación. Lo que marcas «Me lo llevo» queda guardado en este
// dispositivo para que lo encuentres al volver.

function leer(key: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export default function Profundizar({ slug, recursos, className = "" }: { slug: string; recursos: Recurso[]; className?: string }) {
  const KEY = `jmv-profundizar:${slug}`;
  const [camino, setCamino] = useState<CaminoId>("hoy");
  const [plan, setPlan] = useState<string[]>([]);
  const [verPlan, setVerPlan] = useState(false);

  useEffect(() => setPlan(leer(KEY)), [KEY]);

  const toggle = (titulo: string) => {
    setPlan((p) => {
      const next = p.includes(titulo) ? p.filter((t) => t !== titulo) : [...p, titulo];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* sin almacenamiento: el plan vive solo en esta visita */
      }
      return next;
    });
  };

  const lista = verPlan ? recursos.filter((r) => plan.includes(r.titulo)) : recursos.filter((r) => r.camino === camino);

  return (
    <section className={`rounded-3xl bg-gradient-to-b from-[#16335f] to-[#0d1f3d] p-5 ring-1 ring-white/10 ${className}`} aria-labelledby="profundizar-titulo">
      <p className="text-[0.75em] font-bold uppercase tracking-[0.2em] text-[#ffd36e]">Esto no termina aquí</p>
      <h3 id="profundizar-titulo" className="mt-1 font-display text-[1.45em] font-semibold leading-tight">
        Sigue profundizando
      </h3>
      <p className="mt-1 text-[0.9em] text-white/70">¿Cuánto tiempo tienes? Elige un camino y guarda lo que quieras hacer con «Me lo llevo».</p>

      <div className="mt-4 grid grid-cols-3 gap-2" role="tablist" aria-label="Caminos para profundizar">
        {CAMINOS.map((c) => {
          const on = !verPlan && camino === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setCamino(c.id);
                setVerPlan(false);
              }}
              className={`rounded-2xl px-2 py-3 text-center transition ${
                on ? "bg-[#ffd36e] text-[#3b2600] shadow-[0_8px_24px_-8px_rgba(255,211,110,0.7)]" : "bg-white/[0.07] text-white/85 hover:bg-white/[0.12]"
              }`}
            >
              <span className="block text-2xl" aria-hidden="true">
                {c.emoji}
              </span>
              <span className="mt-1 block text-[0.8em] font-bold leading-tight">{c.titulo}</span>
              <span className={`mt-0.5 hidden text-[0.7em] leading-tight sm:block ${on ? "text-[#3b2600]/75" : "text-white/55"}`}>{c.sub}</span>
            </button>
          );
        })}
      </div>

      {plan.length > 0 && (
        <button
          type="button"
          onClick={() => setVerPlan((v) => !v)}
          className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.85em] font-semibold ring-1 transition ${
            verPlan ? "bg-[#2fa36b] text-white ring-[#2fa36b]" : "bg-white/[0.06] text-[#7fe0ae] ring-[#2fa36b]/60"
          }`}
          aria-pressed={verPlan}
        >
          <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> Mi plan · {plan.length}
        </button>
      )}

      <AnimatePresence mode="wait">
        <motion.ul
          key={verPlan ? "plan" : camino}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-4 space-y-3"
        >
          {lista.map((r, i) => {
            const guardado = plan.includes(r.titulo);
            return (
              <motion.li
                key={r.titulo}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-2xl p-4 ring-1 transition ${guardado ? "bg-[#2fa36b]/15 ring-[#2fa36b]/60" : "bg-white/[0.06] ring-white/10"}`}
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-xl" aria-hidden="true">
                    {TIPO_EMOJI[r.tipo]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.7em] font-bold uppercase tracking-wider text-[#ffd36e]/90">{r.tipo}</p>
                    <p className="font-display text-[1.08em] font-semibold leading-snug">{r.titulo}</p>
                    {r.autor && <p className="text-[0.85em] text-white/60">{r.autor}</p>}
                    <p className="mt-1.5 text-[0.9em] leading-relaxed text-white/85">{r.porque}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => toggle(r.titulo)}
                        aria-pressed={guardado}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.8em] font-semibold transition ${
                          guardado ? "bg-[#2fa36b] text-white" : "bg-white/10 text-white hover:bg-white/20"
                        }`}
                      >
                        {guardado ? <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> : <Bookmark className="h-4 w-4" aria-hidden="true" />}
                        {guardado ? "En mi plan" : "Me lo llevo"}
                      </button>
                      {r.href && (
                        <a
                          href={r.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd36e]/15 px-3 py-1.5 text-[0.8em] font-semibold text-[#ffd36e] ring-1 ring-[#ffd36e]/40 hover:bg-[#ffd36e]/25"
                        >
                          Leer en vatican.va <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </AnimatePresence>

      <p className="mt-4 text-[0.8em] leading-relaxed text-white/55">
        Todo lo recomendado es de la Iglesia, de los Padres, de santos o de autores fieles al Magisterio. Si algo no se entiende, conversa con tu asesor o
        con un sacerdote: profundizar en la fe también se hace acompañado.
      </p>
    </section>
  );
}
