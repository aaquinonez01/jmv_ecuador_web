"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Scissors } from "lucide-react";
import Flujo, { type Paso } from "@/components/formaciones/shared/Flujo";
import {
  Chat,
  Citas,
  Cierre,
  Conclusion,
  Conversen,
  Ejemplo,
  Encuesta,
  Errores,
  JuegoTarjetas,
  Kicker,
  Parrafo,
  Pausa,
  Razonamiento,
  Titulo,
} from "@/components/formaciones/shared/piezas";
import Icono, { IconoArte } from "./Icono";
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
  PROFUNDIZAR,
  RAZONAMIENTO,
  SLUG,
  TARJETAS,
  TITULO,
  VENERAR,
} from "./contenido";

// La formación «María, Madre de Dios» a pantalla completa: escenas cortas con algo que
// tocar en cada una y pausas de silencio entre los temas. `group`: modo reunión (para
// proyectar), letra más grande, preguntas para conversar y las pausas se pueden saltar.

type StepId = "respira" | "icono" | "quien" | "p1" | "pesebre" | "p2" | "p3" | "maria" | "juego" | "razon" | "venerar" | "cierre";

const STEPS: Paso<StepId>[] = [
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

/** Recorte del ícono para las pausas */
function ArteRecorte({ art }: { art: "nino" | "maria" }) {
  return (
    <div
      className="absolute"
      style={art === "nino" ? { width: "250%", height: "316%", left: "-121%", top: "-117%" } : { width: "220%", height: "279%", left: "-56%", top: "-40%" }}
    >
      <IconoArte glow />
    </div>
  );
}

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
  return (
    <Flujo
      slug={SLUG}
      titulo={TITULO}
      pasos={STEPS}
      open={open}
      group={group}
      onClose={onClose}
      render={(id, { ready: r, score, setScore }) => {
        switch (id) {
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
                art={<ArteRecorte art="nino" />}
                lines={["Ese niño pequeño…", "…existe desde siempre.", "Es Dios, y quiso tener una mamá.", "En silencio, dile: «Jesús, gracias por hacerte uno de nosotros»."]}
                onReady={r}
              />
            );
          case "p2":
            return <EscenaP2 group={group} onReady={r} />;
          case "p3":
            return (
              <Chat kicker="Pregunta 3 de 3" pregunta={P3.pregunta} conversen={P3.conversen} pasos={P3.chat} group={group} onReady={r}>
                <Conclusion titulo="Una madre es madre de alguien, no de algo.">
                  María no le dio a Jesús su divinidad, pero es madre de la Persona de Jesús. Y esa Persona es el Hijo eterno de Dios. Por eso es, de verdad,{" "}
                  <b>Madre de Dios</b>.
                </Conclusion>
                <p className="mt-3 rounded-2xl bg-white/[0.06] p-3 text-[0.85em] leading-relaxed text-white/75">⚠️ {P3.limite}</p>
                <Citas citas={P3.citas} />
                <Errores items={[P3.error]} />
              </Chat>
            );
          case "maria":
            return (
              <Pausa
                key="maria"
                group={group}
                seconds={20}
                kicker="Pausa"
                title="Un momento con María"
                art={<ArteRecorte art="maria" />}
                lines={["María cargó, alimentó y arrulló a Dios.", "Y hoy también es tu madre.", "En silencio, dile algo con tus palabras.", "«Santa María, Madre de Dios, ruega por nosotros.»"]}
                onReady={r}
              />
            );
          case "juego":
            return (
              <JuegoTarjetas
                cards={TARJETAS}
                intro="Escuchamos muchas frases sobre Jesús y María. ¿Cuáles son fieles a la fe de la Iglesia?"
                group={group}
                onDone={(ok, total) => {
                  setScore({ ok, total });
                  r();
                }}
              />
            );
          case "razon":
            return (
              <Razonamiento
                piezas={RAZONAMIENTO}
                orden={[2, 0, 1]}
                kicker="Todo en tres pasos"
                group={group}
                onReady={r}
                final={
                  <>
                    Así de sencillo y así de profundo. Llamar a María «Madre de Dios» no es exagerar: es decir la verdad sobre <b>Jesús</b>.
                  </>
                }
              />
            );
          case "venerar":
            return <Venerar group={group} onReady={r} />;
          case "cierre":
            return (
              <Cierre
                slug={SLUG}
                titulo="Recemos a la Madre de Dios"
                group={group}
                score={score}
                totalCards={TARJETAS.length}
                oracion={ORACION}
                imagen={
                  <div className="relative" style={{ width: "100%", height: "100%" }}>
                    <IconoArte />
                  </div>
                }
                meLlevo={ME_LLEVO}
                conversen={CONVERSEN_FINAL}
                recursos={PROFUNDIZAR}
                fuentes={FUENTES}
                onReady={r}
                onFinished={onFinished}
              />
            );
        }
      }}
    />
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
