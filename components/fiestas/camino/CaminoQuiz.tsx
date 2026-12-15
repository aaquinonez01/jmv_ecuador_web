"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, CheckCircle2, Loader2, X } from "lucide-react";
import type { Answer, DayResult, FiestaDayContent, QuestionType } from "@/lib/fiestas/types";
import { cn } from "@/lib/utils";
import { FiestaButton, Glass } from "../ui";

// El reto del día con varios formatos para que no sea siempre lo mismo:
// opción múltiple, verdadero/falso, completar la frase (___) y ordenar.

const LETTERS = ["A", "B", "C", "D", "E", "F"];

const KIND_LABEL: Record<QuestionType, string> = {
  choice: "Elige la respuesta",
  truefalse: "¿Verdadero o falso?",
  fill: "Completa la frase",
  order: "Ordena de arriba (primero) a abajo (último)",
};

type Question = FiestaDayContent["questions"][number];

export function CaminoQuiz({
  questions,
  isToday,
  big,
  sending,
  error,
  onSubmit,
}: {
  questions: Question[];
  isToday: boolean;
  /** Oasis o meta: las respuestas valen doble */
  big: boolean;
  sending: boolean;
  error: string;
  onSubmit: (answers: Answer[]) => void;
}) {
  const [step, setStep] = useState(0);
  // Las de ordenar empiezan en el orden en que llegaron (ya vienen desordenadas)
  const [picks, setPicks] = useState<(Answer | undefined)[]>(() => questions.map((q) => (q.type === "order" ? [...q.options] : undefined)));
  const q = questions[step];
  const type: QuestionType = q?.type ?? "choice";
  const ready = (i: number) => picks[i] !== undefined;
  const set = (a: Answer) =>
    setPicks((p) => {
      const n = [...p];
      n[step] = a;
      return n;
    });

  if (!q) return null;

  return (
    <Glass className="overflow-hidden p-5 sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#f5b83d] to-[#ffe7a3]"
            animate={{ width: `${((step + (ready(step) ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-semibold text-white/70">
          {step + 1} de {questions.length}
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f5c867]">{KIND_LABEL[type]}</p>
          {type === "fill" ? (
            <FillPrompt prompt={q.prompt} chosen={typeof picks[step] === "number" ? q.options[picks[step] as number] : null} />
          ) : (
            <p className="mb-5 text-xl font-semibold leading-snug">{q.prompt}</p>
          )}

          {type === "order" ? (
            <OrderList items={(picks[step] as string[]) ?? q.options} onChange={set} />
          ) : type === "truefalse" ? (
            <div className="grid grid-cols-2 gap-3">
              {q.options.map((o, i) => {
                const on = picks[step] === i;
                return (
                  <motion.button
                    key={i}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => set(i)}
                    aria-pressed={on}
                    className={cn(
                      "flex min-h-24 flex-col items-center justify-center gap-1 rounded-3xl border text-lg font-bold transition",
                      on
                        ? i === 0
                          ? "border-[#2fa36b] bg-[#2fa36b] text-white shadow-[0_5px_0_#1a6b44]"
                          : "border-[#d3302f] bg-[#d3302f] text-white shadow-[0_5px_0_#8f1f1e]"
                        : "border-white/20 bg-white/[0.08] text-white shadow-[0_5px_0_rgba(0,0,0,0.3)] hover:bg-white/15 active:translate-y-1 active:shadow-none",
                    )}
                  >
                    <span className="text-3xl" aria-hidden="true">
                      {i === 0 ? "👍" : "👎"}
                    </span>
                    {o}
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div className="grid gap-3">
              {q.options.map((o, i) => {
                const on = picks[step] === i;
                return (
                  <motion.button
                    key={i}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => set(i)}
                    aria-pressed={on}
                    className={cn(
                      "flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-3 text-left font-medium transition",
                      on
                        ? "border-[#f5b83d] bg-[#f5b83d] text-[#3b2600] shadow-[0_4px_0_#9a6504]"
                        : "border-white/20 bg-white/[0.08] text-white shadow-[0_4px_0_rgba(0,0,0,0.3)] hover:bg-white/15 active:translate-y-1 active:shadow-none",
                    )}
                  >
                    <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-xl text-sm font-bold", on ? "bg-[#3b2600] text-[#f5c867]" : "bg-white/15")}>
                      {on ? <Check className="h-4 w-4" strokeWidth={3} /> : LETTERS[i]}
                    </span>
                    {o}
                  </motion.button>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      {error && <p className="mt-4 rounded-2xl bg-[#d3302f]/25 px-4 py-3 text-sm">{error}</p>}
      <div className="mt-6 flex items-center justify-between gap-3">
        <FiestaButton tone="glass" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          <ArrowLeft className="h-4 w-4" /> Atrás
        </FiestaButton>
        {step < questions.length - 1 ? (
          <FiestaButton tone="white" disabled={!ready(step)} onClick={() => setStep((s) => s + 1)}>
            Siguiente <ArrowRight className="h-4 w-4" />
          </FiestaButton>
        ) : (
          <FiestaButton tone="gold" disabled={sending || questions.some((_, i) => !ready(i))} onClick={() => onSubmit(picks as Answer[])}>
            {sending && <Loader2 className="h-5 w-5 animate-spin" />}
            Enviar respuestas
          </FiestaButton>
        )}
      </div>
      <p className="mt-4 text-center text-xs text-white/50">
        Solo tienes una oportunidad.{big ? " Hoy es día especial: cada acierto vale doble." : ""}
        {isToday ? " Si respondes hoy, ganas un bono extra." : ""}
      </p>
    </Glass>
  );
}

/** El enunciado con el espacio en blanco; al elegir, la palabra aparece en su lugar */
function FillPrompt({ prompt, chosen }: { prompt: string; chosen: string | null }) {
  const [before, ...rest] = prompt.split("___");
  const after = rest.join("___");
  return (
    <p className="mb-5 text-xl font-semibold leading-snug">
      {before}
      <span
        className={cn(
          "mx-1 inline-block min-w-24 rounded-lg border-b-4 px-2 text-center",
          chosen ? "border-[#f5b83d] bg-[#f5b83d]/20 text-[#ffe7a3]" : "border-dashed border-white/50 text-white/40",
        )}
      >
        {chosen ?? "?"}
      </span>
      {after}
    </p>
  );
}

/** Ordenar con flechas (cómodo en el celular y accesible con teclado) */
function OrderList({ items, onChange }: { items: string[]; onChange: (next: string[]) => void }) {
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const n = [...items];
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
  };
  return (
    <ol className="grid gap-2">
      {items.map((t, i) => (
        <motion.li
          layout
          key={t}
          className="flex min-h-14 items-center gap-2 rounded-2xl border border-white/20 bg-white/[0.08] py-2 pl-3 pr-2 shadow-[0_4px_0_rgba(0,0,0,0.3)]"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#f5b83d] text-sm font-bold text-[#3b2600]">{i + 1}</span>
          <span className="flex-1 text-[15px] font-medium leading-snug">{t}</span>
          <span className="flex shrink-0 flex-col gap-1">
            <button
              type="button"
              onClick={() => move(i, -1)}
              disabled={i === 0}
              aria-label={`Subir «${t}»`}
              className="grid h-8 w-10 place-items-center rounded-lg bg-white/15 disabled:opacity-25"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => move(i, 1)}
              disabled={i === items.length - 1}
              aria-label={`Bajar «${t}»`}
              className="grid h-8 w-10 place-items-center rounded-lg bg-white/15 disabled:opacity-25"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          </span>
        </motion.li>
      ))}
    </ol>
  );
}

/** Repaso: cada pregunta con la respuesta correcta y la explicación */
export function CaminoReview({ result }: { result: DayResult }) {
  return (
    <div className="space-y-4">
      {result.questions?.map((rq, i) => {
        const type = rq.type ?? "choice";
        if (type === "order") {
          const yours = Array.isArray(rq.yours) ? rq.yours : [];
          const ok = yours.length === rq.options.length && yours.every((t, k) => t === rq.options[k]);
          return (
            <Glass key={rq.id} className="p-5">
              <p className="mb-1 font-semibold">
                {i + 1}. {rq.prompt}
              </p>
              <p className={cn("mb-3 text-sm font-semibold", ok ? "text-[#7be3ad]" : "text-[#ffb4b3]")}>
                {ok ? "¡Orden perfecto!" : "Este es el orden correcto:"}
              </p>
              <ol className="space-y-2">
                {rq.options.map((t, k) => (
                  <li key={t} className="flex items-center gap-3 rounded-2xl border border-[#2fa36b]/60 bg-[#2fa36b]/15 px-4 py-2.5 text-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#2fa36b] text-xs font-bold text-white">{k + 1}</span>
                    <span className="flex-1">{t}</span>
                    {!ok && yours[k] !== t && <span className="text-xs text-white/50">tú: {yours.indexOf(t) + 1}.º</span>}
                  </li>
                ))}
              </ol>
              {rq.explanation && <p className="mt-3 text-sm text-white/70">💡 {rq.explanation}</p>}
            </Glass>
          );
        }
        return (
          <Glass key={rq.id} className="p-5">
            <p className="mb-3 font-semibold">
              {i + 1}. {rq.prompt}
            </p>
            <ul className="space-y-2">
              {rq.options.map((o, oi) => {
                const correct = oi === rq.correctIndex;
                const mine = oi === rq.yours;
                return (
                  <li
                    key={oi}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm",
                      correct ? "border-[#2fa36b] bg-[#2fa36b]/20" : mine ? "border-[#d3302f] bg-[#d3302f]/20" : "border-white/10 bg-white/[0.03] text-white/70",
                    )}
                  >
                    {correct ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4fd18f]" aria-label="Correcta" />
                    ) : mine ? (
                      <X className="h-5 w-5 shrink-0 text-[#ff8a8a]" aria-label="Tu respuesta" />
                    ) : (
                      <span className="w-5 shrink-0 text-center text-xs font-bold text-white/40">{LETTERS[oi]}</span>
                    )}
                    {o}
                  </li>
                );
              })}
            </ul>
            {rq.explanation && <p className="mt-3 text-sm text-white/70">💡 {rq.explanation}</p>}
          </Glass>
        );
      })}
    </div>
  );
}
