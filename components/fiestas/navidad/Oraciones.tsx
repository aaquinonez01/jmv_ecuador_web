"use client";
// Oraciones de la novena de Navidad, para rezarlas tocando y no solo leyendo:
// - Las líneas «Se reza tres veces el Avemaría» se vuelven cuentas de un rosario: al tocar
//   una cuenta se abre la oración (Padrenuestro, Avemaría o Gloria) y con «Amén» se ilumina.
// - El cierre del día (después de «Al terminar») se reza paso a paso: la Virgen, san José,
//   los gozos y el Niño Jesús, cada uno con su figura del pesebre.
// El texto viene de «Oraciones de todos los días» (editable en el admin).
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Music2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { focusOf } from "./Regalo";

/** La figura de cerca, con su centro en el medio del marco (el lienzo de cada capa es 400×400) */
function FocusImg({ src, boost = 1.15 }: { src: string; boost?: number }) {
  const [fx, fy, zoom] = focusOf(src);
  const z = zoom * boost * 100;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className="absolute max-w-none"
      style={{ width: `${z}%`, height: `${z}%`, left: `calc(50% - ${(fx / 400) * z}%)`, top: `calc(50% - ${(fy / 400) * z}%)` }}
    />
  );
}

type RezoKind = "padre" | "ave" | "gloria";

const REZO: Record<RezoKind, { name: string; plural: string; text: string }> = {
  padre: {
    name: "Padrenuestro",
    plural: "Padrenuestros",
    text: "Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.",
  },
  ave: {
    name: "Avemaría",
    plural: "Avemarías",
    text: "Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
  },
  gloria: {
    name: "Gloria",
    plural: "Glorias",
    text: "Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.",
  },
};

const NUM: Record<string, number> = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, siete: 7, diez: 10 };

/** «Se reza un Padrenuestro, un Avemaría y un Gloria.» → ["padre", "ave", "gloria"] */
export function parseRezos(line: string): RezoKind[] | null {
  const m = /^se rezan?\s+(.+?)\.?$/i.exec(line.trim());
  if (!m) return null;
  const out: RezoKind[] = [];
  for (const part of m[1].split(/,\s*|\s+y\s+/)) {
    const p = part.toLowerCase();
    const kind: RezoKind | null = /padre\s*nuestro/.test(p) ? "padre" : /ave\s*mar/.test(p) ? "ave" : /gloria/.test(p) ? "gloria" : null;
    if (!kind) continue;
    const word = /(\S+)\s+veces/.exec(p)?.[1] ?? /^(\S+)/.exec(p)?.[1] ?? "un";
    const n = NUM[word] ?? (Number(word) || 1);
    for (let i = 0; i < n; i++) out.push(kind);
  }
  return out.length ? out : null;
}

type Block = { kind: "text"; text: string } | { kind: "rezos"; items: RezoKind[] } | { kind: "heading"; text: string };

const isHeading = (p: string) => p.length <= 45 && !p.includes("\n") && !/[.!?»:;,]$/.test(p);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function blocksOf(text: string): Block[] {
  const out: Block[] = [];
  for (const p of text.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)) {
    const rezos = parseRezos(p);
    if (rezos) {
      out.push({ kind: "rezos", items: rezos });
      continue;
    }
    // El texto del Gloria que viene justo después de «Se reza… el Gloria» ya está en las cuentas
    const prev = out[out.length - 1];
    if (prev?.kind === "rezos" && prev.items.some((k) => norm(p).startsWith(norm(REZO[k].text).slice(0, 24)))) continue;
    out.push(isHeading(p) ? { kind: "heading", text: p } : { kind: "text", text: p });
  }
  return out;
}

/** Separa la oración del inicio y el cierre (lo que va después de «Al terminar») */
export function splitPrayers(text: string): { opening: string; closing: string } {
  const m = /\n\s*\n\s*al terminar\s*\n\s*\n/i.exec(text);
  if (!m) return { opening: text, closing: "" };
  return { opening: text.slice(0, m.index).trim(), closing: text.slice(m.index + m[0].length).trim() };
}

/* ------------------------------------------------------------------ */
/* Rosario: cuentas que se tocan                                         */
/* ------------------------------------------------------------------ */

function Rosario({ items }: { items: RezoKind[] }) {
  const [lit, setLit] = useState<boolean[]>(() => items.map(() => false));
  const [open, setOpen] = useState<number | null>(null);
  const done = lit.every(Boolean);
  const kinds = [...new Set(items)];
  const label = kinds
    .map((k) => {
      const n = items.filter((x) => x === k).length;
      return n === 1 ? `un ${REZO[k].name}` : `${n} ${REZO[k].plural}`;
    })
    .join(kinds.length > 2 ? ", " : " y ")
    .replace(/, ([^,]+)$/, " y $1");

  const amen = (i: number) => {
    const next = lit.map((v, j) => v || j === i);
    setLit(next);
    const after = next.findIndex((v) => !v);
    setOpen(after === -1 ? null : after);
  };

  return (
    <div className="my-5 rounded-3xl border border-white/15 bg-black/20 p-4 sm:p-5">
      <p className="text-center text-sm font-semibold text-white/80">
        {done ? "✨ ¡Rezado! Gracias" : `Reza ${label} · toca cada cuenta`}
      </p>
      <div className="relative mx-auto mt-4 flex w-fit flex-wrap items-center justify-center gap-3">
        <span aria-hidden="true" className="absolute left-4 right-4 top-1/2 -z-0 h-0.5 -translate-y-1/2 rounded bg-[#f5c867]/30" />
        {items.map((k, i) => {
          const on = lit[i];
          const next = !on && lit.findIndex((v) => !v) === i;
          return (
            <motion.button
              key={i}
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => setOpen(open === i ? null : i)}
              aria-label={`${REZO[k].name}${on ? ", rezado" : ""}`}
              aria-expanded={open === i}
              className={cn(
                "relative z-10 grid place-items-center rounded-full border-2 font-bold transition",
                k === "padre" ? "h-12 w-12 text-base" : k === "gloria" ? "h-11 w-11 text-lg" : "h-10 w-10 text-sm",
                on
                  ? "border-[#ffe7a3] bg-gradient-to-br from-[#ffe7a3] to-[#f5b83d] text-[#3b2600] shadow-[0_0_18px_rgba(245,200,103,0.75)]"
                  : "border-white/30 bg-[#14213d] text-white/80",
                next && "animate-pulse ring-4 ring-[#f5c867]/40",
                open === i && "ring-4 ring-white/60",
              )}
            >
              {on ? <Check className="h-5 w-5" strokeWidth={3} /> : k === "padre" ? "P" : k === "gloria" ? "✦" : "A"}
            </motion.button>
          );
        })}
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-x-3 text-[11px] text-white/45">
        {kinds.map((k) => (
          <span key={k}>{k === "padre" ? "P" : k === "gloria" ? "✦" : "A"} = {REZO[k].name}</span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {open != null && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-2xl border border-[#f5c867]/40 bg-gradient-to-br from-[#f5c867]/15 to-transparent p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5c867]">
                {REZO[items[open]].name}
                {items.length > 1 && <span className="text-white/45"> · {open + 1} de {items.length}</span>}
              </p>
              <p className="mt-2 font-display text-lg italic leading-relaxed text-white">{REZO[items[open]].text}</p>
              {!lit[open] ? (
                <button
                  type="button"
                  onClick={() => amen(open)}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f5b83d] px-5 font-bold text-[#3b2600] shadow-[0_4px_0_#9a6504] active:translate-y-1 active:shadow-none"
                >
                  Amén 🙏
                </button>
              ) : (
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#ffe7a3]">
                  <Check className="h-4 w-4" /> Rezado
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Texto de oración con cuentas                                          */
/* ------------------------------------------------------------------ */

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        b.kind === "rezos" ? (
          <Rosario key={i} items={b.items} />
        ) : b.kind === "heading" ? (
          <p key={i} className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#f5c867] first:mt-0">
            {b.text}
          </p>
        ) : (
          <p key={i} className="mt-3 whitespace-pre-line font-display text-[17px] italic leading-relaxed text-white/95 first:mt-0">
            {b.text}
          </p>
        ),
      )}
    </>
  );
}

/** La oración para empezar el día, con sus Gloria como cuentas */
export function PrayerBlocks({ text }: { text: string }) {
  const blocks = useMemo(() => blocksOf(text), [text]);
  return <Blocks blocks={blocks} />;
}

/* ------------------------------------------------------------------ */
/* Cierre del día: María, José, gozos y el Niño Jesús                    */
/* ------------------------------------------------------------------ */

const NINO_TEXT = `Acuérdate, ¡oh dulcísimo Niño Jesús!, que dijiste a la venerable Margarita del Santísimo Sacramento, y en persona suya a todos tus devotos, estas palabras tan consoladoras para nuestra pobre humanidad agobiada y doliente: «Todo lo que quieras pedir, pídelo por los méritos de mi infancia y nada te será negado».

Llenos de confianza en ti, ¡oh Jesús!, que eres la misma verdad, venimos a exponerte toda nuestra miseria.

Ayúdanos a llevar una vida santa, para conseguir una eternidad bienaventurada.

Concédenos, por los méritos infinitos de tu Encarnación y de tu infancia, la gracia que tanto necesitamos.

Nos entregamos a ti, ¡oh Niño omnipotente!, seguros de que no quedará frustrada nuestra esperanza y de que, en virtud de tu divina promesa, acogerás y atenderás favorablemente nuestra súplica. Amén.`;

type Look = { img: string; color: string; short: string; hint: string };
const LOOKS: { test: RegExp; look: Look }[] = [
  { test: /virgen|maria/, look: { img: "/fiestas/navidad/9-maria.svg", color: "#6b9bff", short: "María", hint: "Con María esperamos a Jesús" } },
  { test: /jose/, look: { img: "/fiestas/navidad/8-jose.svg", color: "#e0a050", short: "José", hint: "José cuida a Jesús y a María" } },
  { test: /gozos|villancico/, look: { img: "/fiestas/navidad/7-angel.svg", color: "#ff7a7a", short: "Gozos", hint: "¡A cantar! Todos juntos" } },
  { test: /nino/, look: { img: "/fiestas/navidad/10-nino.svg", color: "#f5c867", short: "Niño Jesús", hint: "Le contamos lo que llevamos en el corazón" } },
];
const DEFAULT_LOOK: Look = { img: "/fiestas/navidad/2-estrella.svg", color: "#f5c867", short: "Oración", hint: "" };
const lookOf = (title: string) => LOOKS.find((l) => l.test.test(norm(title)))?.look ?? DEFAULT_LOOK;

type Step = { title: string; blocks: Block[]; look: Look };

function stepsOf(closing: string): Step[] {
  const steps: Step[] = [];
  for (const b of blocksOf(closing)) {
    if (b.kind === "heading") steps.push({ title: b.text, blocks: [], look: lookOf(b.text) });
    else if (steps.length) steps[steps.length - 1].blocks.push(b);
    else steps.push({ title: "Oración", blocks: [b], look: DEFAULT_LOOK });
  }
  // La oración al Niño Jesús cierra la novena (p. 35), si el texto del admin no la trae
  if (!steps.some((s) => /nino/.test(norm(s.title)))) {
    const title = "Oración al Niño Jesús";
    steps.push({ title, blocks: blocksOf(NINO_TEXT), look: lookOf(title) });
  }
  // Los gozos no se muestran (decisión del equipo): quedan María, José y el Niño Jesús
  return steps.filter((s) => s.blocks.length && !isSong(s));
}

const isSong = (s: Step) => /gozos|villancico/.test(norm(s.title));

export function CierreNavidad({ text }: { text: string }) {
  const steps = useMemo(() => stepsOf(splitPrayers(text).closing), [text]);
  const [at, setAt] = useState(0);
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));
  const [dir, setDir] = useState(1);
  if (!steps.length) return null;

  const allDone = done.every(Boolean);
  const s = steps[Math.min(at, steps.length - 1)];
  const go = (i: number) => {
    setDir(i > at ? 1 : -1);
    setAt(i);
  };
  const amen = () => {
    setDone((d) => d.map((v, j) => v || j === at));
    if (at < steps.length - 1) go(at + 1);
  };

  return (
    <section className="mt-10" aria-labelledby="cierre-oracion">
      <div className="mb-5 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f5c867]">Para concluir la novena de hoy</p>
        <h2 id="cierre-oracion" className="mt-1 font-display text-3xl font-semibold">
          Recemos junto al pesebre
        </h2>
        <p className="mt-1 text-sm text-white/65">En familia o con tu grupo · toca cada figura</p>
      </div>

      {/* Camino de figuras */}
      <div className="relative mx-auto mb-5 flex max-w-md items-start justify-between px-2">
        <span aria-hidden="true" className="absolute left-10 right-10 top-8 border-t-2 border-dashed border-white/20" />
        {steps.map((st, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-current={i === at ? "step" : undefined}
            className="relative z-10 flex w-20 flex-col items-center gap-1.5"
          >
            <motion.span
              animate={i === at ? { scale: 1.12, y: -2 } : { scale: 1, y: 0 }}
              className={cn(
                "relative grid h-16 w-16 place-items-center overflow-hidden rounded-full border-2 bg-[#0b1a33] shadow-lg",
                i === at ? "border-white" : "border-white/25",
              )}
              style={{ boxShadow: i === at ? `0 0 0 4px ${st.look.color}55, 0 10px 24px -8px ${st.look.color}` : undefined }}
            >
              <span className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 40%, ${st.look.color}66, transparent 70%)` }} />
              <FocusImg src={st.look.img} />
              {done[i] && (
                <span className="absolute -right-0.5 -top-0.5 grid h-6 w-6 place-items-center rounded-full bg-[#2fa36b] text-white ring-2 ring-[#0b1a33]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
              )}
            </motion.span>
            <span className={cn("text-xs font-semibold", i === at ? "text-white" : "text-white/55")}>{st.look.short}</span>
          </button>
        ))}
      </div>

      {/* Tarjeta del paso */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#0b1a33]/80 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={at}
            custom={dir}
            initial={{ opacity: 0, x: 40 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 * dir }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="relative flex items-center gap-4 px-6 pb-4 pt-6 sm:px-8"
              style={{ background: `linear-gradient(135deg, ${s.look.color}40, transparent 75%)` }}
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[1.6rem] border-2 border-white/30"
                style={{ background: `radial-gradient(circle at 50% 40%, ${s.look.color}99, #0b1733 75%)` }}
              >
                <FocusImg src={s.look.img} boost={1.05} />
              </motion.div>
              <div>
                <p className="text-xs font-semibold text-white/55">
                  Paso {at + 1} de {steps.length}
                </p>
                <h3 className="font-display text-2xl font-semibold leading-tight text-white">{s.title}</h3>
                {s.look.hint && <p className="mt-0.5 text-sm" style={{ color: s.look.color }}>{s.look.hint}</p>}
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 sm:px-8">
              {isSong(s) ? (
                <div className="rounded-3xl border border-[#ff7a7a]/40 bg-[#ff7a7a]/10 p-5 text-center">
                  <motion.div
                    animate={{ rotate: [-8, 8, -8] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                    className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full bg-[#ff7a7a]/25 text-[#ffb4b3]"
                  >
                    <Music2 className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                  {s.blocks.map((b, i) =>
                    b.kind === "text" ? (
                      <p key={i} className="whitespace-pre-line font-display text-xl font-semibold italic leading-relaxed text-white">
                        {b.text}
                      </p>
                    ) : null,
                  )}
                  <p className="mt-3 text-xs text-white/55">Cántalo todos juntos 🎶</p>
                </div>
              ) : (
                <Blocks blocks={s.blocks} />
              )}

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => go(at - 1)}
                  disabled={at === 0}
                  className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-white/70 disabled:opacity-0"
                >
                  <ChevronLeft className="h-4 w-4" /> Atrás
                </button>
                {done[at] && at === steps.length - 1 ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#7be3ad]">
                    <Check className="h-5 w-5" /> Rezado
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={amen}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#f5b83d] px-6 font-bold text-[#3b2600] shadow-[0_4px_0_#9a6504] active:translate-y-1 active:shadow-none"
                  >
                    {isSong(s) ? "¡Cantado!" : "Amén"} {at < steps.length - 1 ? <ChevronRight className="h-5 w-5" /> : "🙏"}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Despedida */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-5 rounded-3xl border border-[#f5c867]/40 bg-gradient-to-br from-[#f5c867]/20 to-transparent p-6 text-center"
          >
            <p className="text-3xl" aria-hidden="true">⭐🕯️⭐</p>
            <p className="mt-2 font-display text-xl italic leading-relaxed text-white">
              Que el Señor bendiga nuestros hogares, fortalezca nuestra fe y nos conceda vivir la alegría de su nacimiento. Amén.
            </p>
            <p className="mt-3 text-sm text-white/65">Terminen con un villancico 🎶 y la señal de la cruz ✝️</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
