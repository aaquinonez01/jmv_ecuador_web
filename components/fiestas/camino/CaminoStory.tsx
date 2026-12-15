"use client";

import { Fragment, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { BookOpen, Check, Lightbulb, Search, Share2, Sparkles, Users } from "lucide-react";
import type { Stage } from "@/lib/fiestas/camino";
import { ChapterArt, chapterKind, chapterLook, DatoCard, Pausa, signEmoji, type ChapterKind } from "./StoryParts";
import { cn } from "@/lib/utils";

// El tema de cada día del camino, contado como una historia por capítulos (no un bloque de
// texto): el gancho en grande, cada subtítulo abre un capítulo, las «pistas del 40» son
// tarjetas de detective, las preguntas son globos para pensar, las citas bíblicas son
// etiquetas, la frase para guardar es un póster para compartir y las estaciones del Vía
// Crucis son una línea de tiempo. Lee el mismo texto que escribe el equipo en el admin.

type Block =
  | { kind: "lead"; text: string }
  | { kind: "chapter"; title: string; paras: string[] }
  | { kind: "station"; n: string; title: string; lines: string[] }
  | { kind: "quote"; text: string }
  | { kind: "clue"; label: string; text: string }
  | { kind: "ask"; text: string }
  | { kind: "para"; text: string };

const RESPONSE = /^Te adoramos, oh Cristo/;
const CLUE = /^((?:Primera|Segunda|Tercera|Cuarta|Quinta|Sexta|Séptima|Última)\s+pista(?:\s+del\s+40)?):\s*/i;
const QUOTE = /^Frase para guardar en el corazón:\s*/;
const isTitle = (b: string) => b.length < 60 && !/[.:;,?!»)]$/.test(b) && !b.includes("\n");
const STATION = /^(0[1-9]|1[0-9])\s+(.+)$/;

function parse(text: string): Block[] {
  const raw = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  const out: Block[] = [];
  let chapter: Extract<Block, { kind: "chapter" }> | null = null;
  const push = (b: Block) => {
    chapter = null;
    out.push(b);
  };
  raw.forEach((b, i) => {
    const station = STATION.exec(b.split("\n")[0]);
    if (station && station[2].length < 80) {
      const [, n, title] = station;
      const rest = b.split("\n").slice(1);
      // El texto de la estación puede venir en el mismo bloque o en el siguiente
      push({ kind: "station", n, title, lines: rest });
      return;
    }
    const last = out.at(-1);
    if (last?.kind === "station" && last.lines.length === 0 && !isTitle(b) && !QUOTE.test(b)) {
      last.lines = b.split("\n");
      return;
    }
    if (QUOTE.test(b)) return push({ kind: "quote", text: b.replace(QUOTE, "") });
    const clue = CLUE.exec(b);
    if (clue) return push({ kind: "clue", label: clue[1], text: b.replace(CLUE, "") });
    if (i === 0 && !isTitle(b)) return push({ kind: "lead", text: b });
    if (isTitle(b)) {
      chapter = { kind: "chapter", title: b, paras: [] };
      out.push(chapter);
      return;
    }
    if (b.endsWith("?") && b.length < 220 && !chapter) return push({ kind: "ask", text: b });
    if (chapter) chapter.paras.push(b);
    else out.push({ kind: "para", text: b });
  });
  return out;
}

/** Citas bíblicas y de documentos de la Iglesia como etiquetas, y «citas» en cursiva */
function rich(text: string): ReactNode[] {
  const parts = text.split(
    /(\((?:Magnifica Humanitas|Magnifica humanitas)[^)]{0,30}\)|\((?:[1-3]\s)?[A-ZÁÉÍÓÚ][a-záéíóú]{0,4}\.?\s\d+[,.:]\s?\d+[^)]{0,24}\)|«[^»]{3,220}»)/g,
  );
  return parts.map((p, i) => {
    // Documento del Papa: etiqueta propia
    if (/^\(Magnifica/i.test(p))
      return (
        <span key={i} className="mx-0.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white/15 px-2 py-0.5 align-[1px] text-[13px] font-semibold text-white">
          <span aria-hidden="true">📜</span>
          {p.slice(1, -1)}
        </span>
      );
    if (/^\(/.test(p) && /\d/.test(p))
      return (
        <span key={i} className="mx-0.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#f5b83d]/20 px-2 py-0.5 align-[1px] text-[13px] font-semibold text-[#ffe7a3]">
          <BookOpen className="h-3 w-3" aria-hidden="true" />
          {p.slice(1, -1)}
        </span>
      );
    if (/^«/.test(p))
      return (
        <em key={i} className="font-display text-[1.06em] text-white">
          {p}
        </em>
      );
    return <Fragment key={i}>{p}</Fragment>;
  });
}

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
};

export default function CaminoStory({
  text,
  stage,
  source,
  figure,
  signature,
}: {
  /** Con qué firma se comparte la frase del día («— Novena de Navidad · JMV Ecuador») */
  signature?: string;
  text: string;
  stage: Stage;
  source?: string | null;
  /** La figura que se gana hoy (p. ej. del pesebre): se muestra junto al signo del día */
  figure?: { url: string; name: string } | null;
}) {
  const [main, more] = text.split(/\n?\s*\[\[mas\]\]\s*\n?/);
  const blocks = parse(main);
  const stations = blocks.filter((b) => b.kind === "station").length;
  const words = main.split(/\s+/).length;

  let chapterNo = 0;
  let paused = false;
  return (
    <div className="space-y-6">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
        <Sparkles className="h-3.5 w-3.5 text-[#f5c867]" aria-hidden="true" />
        {Math.max(2, Math.round(words / 180))} min de lectura{stations ? ` · ${stations} estaciones` : ""}
      </p>

      {blocks.map((b, i) => {
        switch (b.kind) {
          case "lead":
            return (
              <DatoCard key={i} text={b.text} stage={stage}>
                {rich(b.text)}
              </DatoCard>
            );
          case "chapter": {
            chapterNo++;
            const kind = chapterKind(b.title);
            // Después de la Palabra, una pausa para respirar (una sola vez)
            const pauseHere = kind === "palabra" && !paused;
            if (pauseHere) paused = true;
            return (
              <Fragment key={i}>
                <Chapter b={b} n={chapterNo} kind={kind} figure={figure} />
                {pauseHere && <Pausa />}
              </Fragment>
            );
          }
          case "station":
            return <Station key={i} b={b} last={!blocks.slice(i + 1).some((x) => x.kind === "station")} />;
          case "clue":
            return (
              <motion.div key={i} {...reveal} className="relative overflow-hidden rounded-3xl border-2 border-dashed border-[#ffd36e]/60 bg-[#ffd36e]/10 p-5 sm:p-6">
                <span aria-hidden="true" className="absolute -right-3 -top-6 font-display text-[7rem] font-bold leading-none text-[#ffd36e]/15">
                  40
                </span>
                <p className="relative mb-2 inline-flex items-center gap-2 rounded-full bg-[#ffd36e] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#3b2600]">
                  <Search className="h-3.5 w-3.5" aria-hidden="true" /> {b.label}
                </p>
                <p className="relative text-[17px] leading-relaxed text-white">{rich(b.text)}</p>
              </motion.div>
            );
          case "ask":
            return <Ask key={i} text={b.text} />;
          case "quote":
            return <QuotePoster key={i} text={b.text} stage={stage} signature={signature} />;
          default:
            return (
              <motion.p key={i} {...reveal} className="text-[17px] leading-relaxed text-white/90">
                {rich(b.text)}
              </motion.p>
            );
        }
      })}

      {source && (
        <p className="flex items-center gap-2 text-xs text-white/50">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> {source}
        </p>
      )}

      {more?.trim() && <Deeper text={more} />}
    </div>
  );
}

/** Un capítulo con su imagen: el signo (con la figura del día), la Palabra como pergamino, el Papa, los vicentinos */
function Chapter({
  b,
  n,
  kind,
  figure,
}: {
  b: Extract<Block, { kind: "chapter" }>;
  n: number;
  kind: ChapterKind;
  figure?: { url: string; name: string } | null;
}) {
  const look = chapterLook(kind);
  const paper = kind === "palabra";
  return (
    <motion.section
      {...reveal}
      className="relative overflow-hidden rounded-3xl border-2 p-5 shadow-[0_5px_0_rgba(0,0,0,0.25)] sm:p-7"
      style={{ background: look.bg, borderColor: look.border }}
    >
      {paper && (
        // Bordes de pergamino
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_40px_rgba(122,75,34,0.35)]" />
      )}
      <div className="relative mb-4 flex flex-wrap items-center justify-between gap-3">
        <ChapterArt kind={kind} emoji={kind === "signo" ? signEmoji(b.paras.join(" ")) : "✨"} figure={kind === "signo" ? figure : null} />
        {look.tag && (
          <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-[0_2px_0_rgba(0,0,0,0.25)]" style={{ background: look.badge, color: look.badgeInk }}>
            {n} · {look.tag}
          </span>
        )}
      </div>
      <h3 className={cn("relative font-display text-xl font-semibold leading-tight sm:text-2xl", paper ? "text-[#3b2600]" : "text-white")}>
        {kind === "otro" && (
          <span className="mr-2 inline-grid h-8 w-8 place-items-center rounded-lg bg-[#f5b83d] align-middle text-base font-bold text-[#3b2600]">{n}</span>
        )}
        {b.title}
      </h3>
      <div className={cn("relative mt-3 space-y-4 text-[17px] leading-relaxed", paper ? "font-display text-[18px] text-[#3b2a17] [&_em]:text-[#5a3a1c] [&_span]:bg-[#7a4b22]/15 [&_span]:text-[#5a3a1c]" : "text-white/90")}>
        {b.paras.map((p, k) =>
          p.endsWith("?") && p.length < 220 ? <Ask key={k} text={p} /> : <p key={k}>{rich(p)}</p>,
        )}
      </div>
    </motion.section>
  );
}

function Ask({ text }: { text: string }) {
  return (
    <motion.div {...reveal} className="flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 text-xl" aria-hidden="true">
        🤔
      </span>
      <p className="relative rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[16px] font-semibold leading-snug" style={{ color: "#3d1d4f" }}>
        {text}
      </p>
    </motion.div>
  );
}

function Station({ b, last }: { b: Extract<Block, { kind: "station" }>; last: boolean }) {
  const lines = b.lines.filter((l) => !RESPONSE.test(l));
  const response = b.lines.find((l) => RESPONSE.test(l));
  return (
    <motion.div {...reveal} className="relative flex gap-4">
      {/* La línea del camino de la cruz */}
      <div className="flex flex-col items-center">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-[#ffd36e] bg-[#2a1233] font-display text-lg font-bold text-[#ffd36e] shadow-[0_0_0_6px_rgba(255,211,110,0.12)]">
          {Number(b.n)}
        </span>
        {!last && <span aria-hidden="true" className="mt-1 w-0.5 flex-1 bg-gradient-to-b from-[#ffd36e]/70 to-[#ffd36e]/10" />}
      </div>
      <div className="flex-1 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f5c867]">Estación {Number(b.n)}</p>
        <h3 className="font-display text-xl font-semibold leading-tight text-white sm:text-2xl">{b.title}</h3>
        <div className="mt-3 space-y-2 text-[16px] leading-relaxed text-white/90">
          {lines.map((l, k) =>
            l.trim().endsWith("?") ? (
              <p key={k} className="rounded-2xl border-l-4 border-[#ffb4b3] bg-white/[0.06] px-4 py-2 italic">
                {l}
              </p>
            ) : (
              <p key={k}>{rich(l)}</p>
            ),
          )}
        </div>
        {response && (
          <div className="mt-3 overflow-hidden rounded-2xl text-sm">
            {response.split("/").map((part, k) => (
              <p key={k} className={cn("px-4 py-2", k === 0 ? "bg-white/10 text-white" : "bg-[#f5b83d] font-semibold text-[#3b2600]")}>
                <span className="mr-2 font-bold opacity-70">{k === 0 ? "V/" : "R/"}</span>
                {part.trim()}
              </p>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function QuotePoster({ text, stage, signature }: { text: string; stage: Stage; signature?: string }) {
  const [done, setDone] = useState(false);
  const share = async () => {
    const msg = `${text}\n\n— ${signature ?? "JMV Ecuador"}`;
    try {
      if (navigator.share) await navigator.share({ text: msg });
      else {
        await navigator.clipboard.writeText(msg);
        setDone(true);
        setTimeout(() => setDone(false), 2500);
      }
    } catch {
      /* canceló */
    }
  };
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-[2rem] px-6 pb-6 pt-10 text-center shadow-[0_6px_0_rgba(0,0,0,0.3),0_24px_50px_-20px_rgba(0,0,0,0.6)] sm:px-10"
      style={{ background: `linear-gradient(160deg, ${stage.to} 0%, ${stage.from} 55%, #2a1233 100%)` }}
    >
      <span aria-hidden="true" className="absolute left-4 top-0 font-display text-[8rem] leading-none text-white/20">
        “
      </span>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-white/80">Para guardar en el corazón</p>
      <blockquote className="relative font-display text-2xl font-semibold italic leading-snug text-white sm:text-3xl" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.35)" }}>
        {text}
      </blockquote>
      <button
        type="button"
        onClick={share}
        className="relative mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold shadow-[0_3px_0_rgba(0,0,0,0.3)] active:translate-y-0.5"
        style={{ color: "#3d1d4f" }}
      >
        {done ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />} {done ? "Copiada" : "Compartir esta frase"}
      </button>
    </motion.figure>
  );
}

/** «Para profundizar»: datos y dinámicas para el grupo, en tarjetas */
function Deeper({ text }: { text: string }) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  return (
    <details className="group overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04]">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-3 font-semibold text-white [&::-webkit-details-marker]:hidden">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#5fc0d4]/25 text-[#bff3ff]">
          <Users className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="flex-1">
          Para profundizar <span className="block text-xs font-normal text-white/55">Datos y una dinámica para vivirlo en grupo</span>
        </span>
        <span className="text-lg text-white/60 transition group-open:rotate-90" aria-hidden="true">
          ›
        </span>
      </summary>
      <div className="grid gap-3 border-t border-white/10 p-4 sm:grid-cols-2">
        {blocks.map((b, i) => {
          const m = /^([^:]{2,40}):\s*/.exec(b);
          const label = m?.[1];
          const isData = label && /dato|sab[íi]as/i.test(label);
          return (
            <div key={i} className={cn("rounded-2xl p-4 text-[15px] leading-relaxed", isData ? "bg-[#ffd36e]/10" : "bg-white/[0.06]")}>
              {label && (
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#f5c867]">
                  {isData ? <Lightbulb className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />} {label}
                </p>
              )}
              <p className="text-white/85">{rich(label ? b.slice(m![0].length) : b)}</p>
            </div>
          );
        })}
      </div>
    </details>
  );
}
