"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { FiestaButton } from "@/components/fiestas/ui";
import { hasSession } from "@/lib/fiestas/api";

// Pantalla completa de una formación interactiva: escenas en orden, cada una se habilita
// cuando se completa. En modo personal y con sesión se retoma donde se quedó. `group`: modo reunión.

export interface Paso<Id extends string> {
  id: Id;
  /** Texto del botón para pasar al siguiente */
  next: string;
}

export interface FlujoCtx {
  group: boolean;
  /** Marca la escena actual como completada */
  ready: () => void;
  score: { ok: number; total: number } | null;
  setScore: (s: { ok: number; total: number }) => void;
}

export default function Flujo<Id extends string>({
  slug,
  titulo,
  pasos,
  open,
  group,
  onClose,
  render,
}: {
  slug: string;
  titulo: string;
  pasos: Paso<Id>[];
  open: boolean;
  group: boolean;
  onClose: () => void;
  render: (id: Id, ctx: FlujoCtx) => ReactNode;
}) {
  const KEY = `jmv-formacion:${slug}`;
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState<Set<Id>>(new Set());
  const [score, setScore] = useState<{ ok: number; total: number } | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  // Retoma donde se quedó (solo en el modo personal)
  useEffect(() => {
    if (!open) return;
    // Retomar solo tiene sentido con sesión: sin ella siempre se empieza desde el principio
    if (group || !hasSession()) {
      setStep(0);
      setReady(new Set());
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as { step?: number; ready?: Id[] } | null;
      if (saved?.step && saved.step < pasos.length) {
        setStep(saved.step);
        setReady(new Set(saved.ready ?? []));
      }
    } catch {
      /* sin almacenamiento */
    }
  }, [open, group, KEY, pasos.length]);

  useEffect(() => {
    if (!open || group || !hasSession()) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ step, ready: [...ready] }));
    } catch {
      /* sin almacenamiento */
    }
  }, [open, group, step, ready, KEY]);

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
  const cur = pasos[step];
  const markReady = (id: Id) => setReady((s) => (s.has(id) ? s : new Set(s).add(id)));
  const canNext = ready.has(cur.id);
  const go = (d: number) => setStep((s) => Math.min(pasos.length - 1, Math.max(0, s + d)));
  const scene = render(cur.id, { group, ready: () => markReady(cur.id), score, setScore });

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titulo}
      className={`fixed inset-0 z-[90] flex flex-col bg-[radial-gradient(120%_80%_at_50%_0%,#1d4e8a_0%,#0f2547_45%,#070d1d_100%)] text-white ${
        group ? "text-[1.12rem] sm:text-xl" : ""
      }`}
    >
      {/* Cabecera: progreso y cerrar */}
      <div className="flex items-center gap-3 px-4 pb-2 pt-[max(env(safe-area-inset-top),0.75rem)]">
        <div className="flex flex-1 gap-1" aria-label={`Paso ${step + 1} de ${pasos.length}`}>
          {pasos.map((s, i) => (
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
          <FiestaButton className="flex-1" disabled={!canNext} onClick={() => (step === pasos.length - 1 ? onClose() : go(1))}>
            {canNext ? cur.next : "Completa esta parte"}
            {canNext && step < pasos.length - 1 && <ArrowRight className="h-5 w-5" aria-hidden="true" />}
          </FiestaButton>
        </div>
      </div>
    </div>,
    document.body,
  );
}
