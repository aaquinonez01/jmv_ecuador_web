"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import Flujo, { type Paso } from "@/components/formaciones/shared/Flujo";
import { Cierre, Conversen, Ejemplo, Kicker, Parrafo, Pausa, Razonamiento, Titulo } from "@/components/formaciones/shared/piezas";
import { IconoArte } from "./Icono";
import { ArmaIcono, CincoErrores, DeQuienEsMama, Detector, Efeso, Escape, Laboratorio, MapaPaz } from "./Juegos";
import {
  CONVERSEN_FINAL,
  FUENTES,
  ME_LLEVO,
  ORACION,
  P1,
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

type StepId =
  | "respira"
  | "armar"
  | "quien"
  | "efeso"
  | "linea"
  | "mama"
  | "pesebre"
  | "lab"
  | "maria"
  | "detector"
  | "errores"
  | "escape"
  | "razon"
  | "venerar"
  | "paz"
  | "cierre";

const STEPS: Paso<StepId>[] = [
  { id: "respira", next: "Empezar" },
  { id: "armar", next: "Seguir" },
  { id: "quien", next: "Viajar al año 431" },
  { id: "efeso", next: "Desde siempre hasta Belén" },
  { id: "linea", next: "Un juego de mamás" },
  { id: "mama", next: "Un momento de silencio" },
  { id: "pesebre", next: "Al laboratorio" },
  { id: "lab", next: "Un momento con María" },
  { id: "maria", next: "Detector de herejías" },
  { id: "detector", next: "Encuentra los errores" },
  { id: "errores", next: "Escape room" },
  { id: "escape", next: "Arma la conclusión" },
  { id: "razon", next: "¿Entonces es una diosa?" },
  { id: "venerar", next: "Velas por la paz" },
  { id: "paz", next: "Para terminar" },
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
          case "armar":
            return <ArmaIcono group={group} onReady={r} />;
          case "quien":
            return <EscenaQuien group={group} onReady={r} />;
          case "efeso":
            return <Efeso group={group} onReady={r} />;
          case "linea":
            return <EscenaLinea onReady={r} />;
          case "mama":
            return <DeQuienEsMama group={group} onReady={r} />;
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
          case "lab":
            return <Laboratorio group={group} onReady={r} />;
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
          case "detector":
            return (
              <Detector
                group={group}
                onDone={(ok, total) => {
                  setScore({ ok, total });
                  r();
                }}
              />
            );
          case "errores":
            return <CincoErrores group={group} onReady={r} />;
          case "escape":
            return <Escape group={group} onReady={r} />;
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
          case "paz":
            return <MapaPaz group={group} onReady={r} />;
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

/** La línea del tiempo: del Hijo eterno a Belén */
function EscenaLinea({ onReady }: { onReady: () => void }) {
  const [v, setV] = useState(0);
  const tramo = P1.linea.find((t) => v < t.hasta) ?? P1.linea[P1.linea.length - 1];
  useEffect(() => {
    if (v >= 95) onReady();
  }, [v, onReady]);
  return (
    <div>
      <Kicker>¿Cómo puede Dios tener mamá si es eterno?</Kicker>
      <Titulo>Del «desde siempre» a Belén</Titulo>
      <Parrafo>Desliza y acompaña al Hijo eterno de Dios hasta Belén 👇</Parrafo>
      <div className="relative mt-4 h-44 overflow-hidden rounded-3xl bg-[linear-gradient(90deg,#120a2e_0%,#1d2f6b_55%,#0f2547_100%)] ring-1 ring-white/15">
        {Array.from({ length: 22 }, (_, i) => (
          <span key={i} className="absolute h-1 w-1 rounded-full bg-white/70" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 70}%`, opacity: 0.3 + ((i * 7) % 10) / 15 }} />
        ))}
        <span className="absolute left-3 top-3 text-[0.75em] font-semibold text-white/70">∞ Desde siempre</span>
        <span className="absolute right-3 top-3 text-[0.75em] font-semibold text-white/70">Belén ✦</span>
        <motion.div className="absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center" animate={{ left: `${8 + v * 0.84}%` }} transition={{ type: "spring", stiffness: 200, damping: 30 }}>
          <motion.div className="rounded-full bg-[radial-gradient(circle,#fff6d6_0%,#ffd36e_45%,rgba(255,211,110,0)_72%)]" animate={{ width: v > 66 ? 56 : 80, height: v > 66 ? 56 : 80 }} />
          {v > 66 && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute text-3xl" aria-hidden="true">
              👶
            </motion.span>
          )}
        </motion.div>
        {v > 33 && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#1d4e8a] px-3 py-1 text-[0.75em] font-semibold">
            💙 María dice «sí»
          </motion.span>
        )}
      </div>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Recorrer la historia del Hijo de Dios" className="mt-4 w-full accent-[#ffd36e]" />
      <AnimatePresence mode="wait">
        <motion.div key={tramo.titulo} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 rounded-2xl bg-white/[0.07] p-4">
          <p className="font-semibold text-[#ffd36e]">{tramo.titulo}</p>
          <p className="mt-1 leading-relaxed">{tramo.texto}</p>
        </motion.div>
      </AnimatePresence>
      {v >= 95 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Ejemplo>{P1.ejemplo}</Ejemplo>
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
