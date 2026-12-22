"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, RotateCw } from "lucide-react";
import Flujo, { type Paso } from "@/components/formaciones/shared/Flujo";
import {
  Chat,
  Cierre,
  Citas,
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
import Medalla, { MedallaArte } from "./Medalla";
import {
  CONVERSEN_FINAL,
  FUENTES,
  HISTORIA,
  ME_LLEVO,
  MEDALLA,
  ORACION,
  P1,
  P2,
  P3,
  PALABRA,
  PROFUNDIZAR,
  QUE_ES,
  RAZONAMIENTO,
  SLUG,
  TARJETAS,
  TITULO,
} from "./contenido";

// La formación «María, Inmaculada Concepción» a pantalla completa. Misma mecánica que las
// demás formaciones interactivas (ver shared/Flujo): escenas con algo que tocar y pausas.

type StepId =
  | "respira"
  | "medalla"
  | "quees"
  | "palabra"
  | "p1"
  | "llena"
  | "p2"
  | "p3"
  | "silencio"
  | "juego"
  | "historia"
  | "razon"
  | "cierre";

const STEPS: Paso<StepId>[] = [
  { id: "respira", next: "Empezar" },
  { id: "medalla", next: "Seguir" },
  { id: "quees", next: "Una palabra del ángel" },
  { id: "palabra", next: "Primera pregunta" },
  { id: "p1", next: "Un momento de silencio" },
  { id: "llena", next: "Segunda pregunta" },
  { id: "p2", next: "Tercera pregunta" },
  { id: "p3", next: "Un momento con la Inmaculada" },
  { id: "silencio", next: "¿Fiel o herejía?" },
  { id: "juego", next: "Un poco de historia" },
  { id: "historia", next: "Arma la conclusión" },
  { id: "razon", next: "Para terminar" },
  { id: "cierre", next: "Salir" },
];

/** La medalla dentro del círculo de las pausas: entera o el rostro de la Virgen */
function ArtePausa({ modo }: { modo: "entera" | "rostro" }) {
  return (
    <div
      className="absolute"
      style={modo === "rostro" ? { width: "300%", height: "380%", left: "-100%", top: "-45%" } : { width: "72%", height: "91%", left: "14%", top: "4.5%" }}
    >
      <MedallaArte glow />
    </div>
  );
}

export default function Inmaculada({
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
                art={<ArtePausa modo="entera" />}
                lines={[
                  "Deja el celular quieto en tus manos.",
                  "Inhala despacio… exhala despacio.",
                  "«Ven, Espíritu Santo, abre mi mente y mi corazón.»",
                  "«Oh María sin pecado concebida, ruega por nosotros que recurrimos a ti.»",
                ]}
                onReady={r}
              />
            );
          case "medalla":
            return <EscenaMedalla group={group} onReady={r} />;
          case "quees":
            return <EscenaQueEs group={group} onReady={r} />;
          case "palabra":
            return <EscenaPalabra group={group} onReady={r} />;
          case "p1":
            return <EscenaP1 group={group} onReady={r} />;
          case "llena":
            return (
              <Pausa
                key="llena"
                group={group}
                seconds={20}
                kicker="Pausa"
                title="«Alégrate, llena de gracia»"
                art={<ArtePausa modo="rostro" />}
                lines={[
                  "Así saludó el ángel a María.",
                  "Dios la llenó de su amor desde el primer instante.",
                  "A ti también te mira con ese amor.",
                  "En silencio, dale gracias por algo que te ha regalado sin merecerlo.",
                ]}
                onReady={r}
              />
            );
          case "p2":
            return (
              <Chat kicker="Pregunta 2 de 3" pregunta={P2.pregunta} conversen={P2.conversen} pasos={P2.chat} group={group} onReady={r}>
                <Conclusion titulo={P2.conclusion.titulo}>{P2.conclusion.texto}</Conclusion>
                <p className="mt-3 rounded-2xl bg-white/[0.06] p-3 text-[0.85em] leading-relaxed text-white/75">⚠️ {P2.limite}</p>
                <Citas citas={P2.citas} />
                {group && <Conversen group>¿Qué le responderían ahora a alguien que les cita Romanos 3,23 para decir que María pecó?</Conversen>}
              </Chat>
            );
          case "p3":
            return <EscenaP3 group={group} onReady={r} />;
          case "silencio":
            return (
              <Pausa
                key="silencio"
                group={group}
                seconds={20}
                kicker="Pausa"
                title="Un momento con la Inmaculada"
                art={<ArtePausa modo="entera" />}
                lines={[
                  "María fue preparada para recibir a Jesús.",
                  "Tú también puedes prepararle tu corazón.",
                  "Piensa en algo que quieres dejar en sus manos.",
                  "«Oh María sin pecado concebida, ruega por nosotros que recurrimos a ti.»",
                ]}
                onReady={r}
              />
            );
          case "juego":
            return (
              <JuegoTarjetas
                cards={TARJETAS}
                intro="Sobre la Inmaculada se dicen muchas cosas, algunas muy confundidas. ¿Cuáles son fieles a la fe de la Iglesia?"
                group={group}
                onDone={(ok, total) => {
                  setScore({ ok, total });
                  r();
                }}
              />
            );
          case "historia":
            return <EscenaHistoria group={group} onReady={r} />;
          case "razon":
            return (
              <Razonamiento
                piezas={RAZONAMIENTO}
                orden={[2, 3, 0, 1]}
                kicker="Todo en cuatro pasos"
                group={group}
                onReady={r}
                final={
                  <>
                    La Inmaculada no aleja a María de nosotros: muestra lo que la gracia de <b>Jesús</b> puede hacer en una persona que le dice «sí».
                  </>
                }
              />
            );
          case "cierre":
            return (
              <Cierre
                slug={SLUG}
                titulo="Recemos a la Inmaculada"
                group={group}
                score={score}
                totalCards={TARJETAS.length}
                oracion={ORACION}
                imagen={<MedallaArte />}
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

function EscenaMedalla({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [cara, setCara] = useState<"anverso" | "reverso">("anverso");
  const [found, setFound] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const need = 5;
  const p = MEDALLA.find((x) => x.id === active);
  const delReverso = MEDALLA.filter((x) => x.cara === "reverso");
  useEffect(() => {
    if (found.size >= need) onReady();
  }, [found, onReady]);
  const tap = (id: string) => {
    setActive(id);
    setFound((s) => new Set(s).add(id));
  };
  const anversoListo = MEDALLA.filter((x) => x.cara === "anverso").every((x) => found.has(x.id));
  return (
    <div>
      <Kicker>Primero, mira</Kicker>
      <Titulo>Una medalla que predica</Titulo>
      <Parrafo>
        En 1830 la Virgen le mostró esta medalla a santa Catalina Labouré. Cada detalle enseña algo sobre la Inmaculada. Toca los <b className="text-[#ffd36e]">?</b>… y no
        te olvides de girarla.
      </Parrafo>
      <div className={`mt-5 grid items-start gap-5 ${group ? "sm:grid-cols-[minmax(0,320px)_1fr]" : ""}`}>
        <div>
          <Medalla cara={cara} found={found} active={active} onTap={tap} />
          <motion.button
            type="button"
            onClick={() => {
              setCara((c) => (c === "anverso" ? "reverso" : "anverso"));
              setActive(null);
            }}
            animate={anversoListo && cara === "anverso" ? { scale: [1, 1.06, 1] } : {}}
            transition={{ repeat: anversoListo && cara === "anverso" ? Infinity : 0, duration: 1.4 }}
            className="mx-auto mt-4 flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-bold text-[#0f2547] shadow-lg"
          >
            <RotateCw className="h-4 w-4" aria-hidden="true" /> {cara === "anverso" ? "Girar la medalla" : "Ver el frente"}
          </motion.button>
        </div>
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {p ? (
              <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-3xl bg-white p-5 text-[#0f2547]">
                <p className="font-display text-[1.25em] font-semibold">{p.titulo}</p>
                <p className="mt-2 leading-relaxed">{p.texto}</p>
              </motion.div>
            ) : (
              <motion.p key="none" className="rounded-3xl border border-dashed border-white/25 p-5 text-center text-white/70">
                👆 Toca un punto de la medalla
              </motion.p>
            )}
          </AnimatePresence>
          <p className="mt-3 text-center text-[0.85em] text-white/70">
            Descubiertos: <b className="text-[#ffd36e]">{found.size}</b> de {MEDALLA.length}
            {found.size < need && ` · descubre al menos ${need} para seguir`}
            {cara === "anverso" && !delReverso.some((x) => found.has(x.id)) && found.size >= 2 && " · ¡gírala para ver el reverso!"}
          </p>
          {found.size >= need && group && <Conversen group>¿Quién lleva hoy su medalla? ¿Qué significa para ustedes?</Conversen>}
        </div>
      </div>
    </div>
  );
}

function EscenaQueEs({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<"ic" | "cv" | null>(null);
  const [ok, setOk] = useState(0);
  const done = i >= QUE_ES.length;
  useEffect(() => {
    if (done) onReady();
  }, [done, onReady]);
  const item = QUE_ES[i];
  const right = pick !== null && item && pick === item.es;
  return (
    <div>
      <Kicker>Antes de todo</Kicker>
      <Titulo>¿Qué es y qué NO es?</Titulo>
      <Parrafo>
        Mucha gente confunde dos verdades distintas. ¿De qué habla cada frase: de cómo fue concebida <b>María</b> o de cómo fue concebido <b>Jesús</b>?
      </Parrafo>
      <div className="mt-4 grid grid-cols-2 gap-2 text-center text-[0.85em]">
        <div className="rounded-2xl bg-[#2f6fc0]/30 p-3 ring-1 ring-[#8fb6e6]/40">
          <p className="text-2xl" aria-hidden="true">🤍</p>
          <p className="font-bold">Inmaculada Concepción</p>
          <p className="text-white/70">María, sin pecado original</p>
        </div>
        <div className="rounded-2xl bg-[#ffd36e]/15 p-3 ring-1 ring-[#ffd36e]/40">
          <p className="text-2xl" aria-hidden="true">👶</p>
          <p className="font-bold">Concepción virginal</p>
          <p className="text-white/70">Jesús, por obra del Espíritu Santo</p>
        </div>
      </div>
      {!done ? (
        <>
          <p className="mt-5 text-center text-[0.85em] text-white/60">
            Frase {i + 1} de {QUE_ES.length}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-2 rounded-3xl p-5 text-center ${pick ? (right ? "bg-[#e6f7ee] text-[#0f3d26]" : "bg-[#fde8e8] text-[#5a1520]") : "bg-white text-[#0f2547]"}`}
            >
              <p className="font-display text-[1.25em] font-semibold leading-snug">«{item.frase}»</p>
              {pick && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 leading-relaxed">
                  <b>{right ? "¡Bien! " : "¡Uy! "}</b>
                  {item.porque}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
          {!pick ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setPick("ic");
                  if (item.es === "ic") setOk((n) => n + 1);
                }}
                className="rounded-2xl bg-[#2f6fc0] px-3 py-3 font-bold"
              >
                🤍 De María
              </button>
              <button
                type="button"
                onClick={() => {
                  setPick("cv");
                  if (item.es === "cv") setOk((n) => n + 1);
                }}
                className="rounded-2xl bg-[#ffd36e] px-3 py-3 font-bold text-[#3b2600]"
              >
                👶 De Jesús
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setPick(null);
                setI((n) => n + 1);
              }}
              className="mt-3 w-full rounded-2xl bg-white/15 px-4 py-3 font-semibold hover:bg-white/25"
            >
              {i + 1 < QUE_ES.length ? "Siguiente frase" : "Ver resultado"}
            </button>
          )}
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
          <p className="mt-5 text-center font-semibold">
            Acertaste {ok} de {QUE_ES.length} 🎯
          </p>
          <Conclusion titulo="La Inmaculada Concepción habla de María.">
            Desde el primer instante de su vida, en el seno de su madre, María fue preservada del pecado original. La concepción virginal, en cambio, habla de Jesús.
          </Conclusion>
          {group && <Conversen group>¿Alguno de ustedes las confundía? Es de lo más común: ¡ahora ya pueden explicarlo!</Conversen>}
        </motion.div>
      )}
    </div>
  );
}

function EscenaPalabra({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const all = seen.size === PALABRA.partes.length;
  useEffect(() => {
    if (all) onReady();
  }, [all, onReady]);
  const parte = PALABRA.partes.find((x) => x.id === active);
  return (
    <div>
      <Kicker>Una palabra del ángel</Kicker>
      <Titulo>«Alégrate, llena de gracia» (Lc 1,28)</Titulo>
      <Parrafo>San Lucas escribió en griego. Donde decimos «llena de gracia», él escribió una sola palabra. Tócala por partes para descubrir lo que esconde:</Parrafo>
      <div className="mt-5 rounded-3xl bg-white/[0.06] p-5 text-center ring-1 ring-white/10">
        <div className="flex flex-wrap items-end justify-center font-display text-[2.1em] font-semibold leading-none sm:text-[2.6em]" lang="el">
          {PALABRA.partes.map((x) => {
            const on = active === x.id;
            const visto = seen.has(x.id);
            return (
              <motion.button
                key={x.id}
                type="button"
                onClick={() => {
                  setActive(x.id);
                  setSeen((s) => new Set(s).add(x.id));
                }}
                whileTap={{ scale: 0.92 }}
                aria-pressed={on}
                aria-label={`Parte «${x.trozo}»: ${x.titulo}`}
                className={`relative mx-0.5 rounded-xl px-1.5 py-2 transition ${
                  on ? "bg-[#ffd36e] text-[#3b2600]" : visto ? "bg-[#2fa36b]/30 text-white" : "bg-white/10 text-[#ffd36e] hover:bg-white/20"
                }`}
              >
                {!visto && <span className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-white/80" />}
                {x.trozo}
              </motion.button>
            );
          })}
        </div>
        <p className="mt-3 text-[0.9em] text-white/70">
          Se lee <i>{PALABRA.lectura}</i> · {seen.size} de {PALABRA.partes.length}
        </p>
      </div>
      <AnimatePresence mode="wait">
        {parte && (
          <motion.div key={parte.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-3xl bg-white p-5 text-[#0f2547]">
            <p className="font-display text-[1.25em] font-semibold">{parte.titulo}</p>
            <p className="mt-1 leading-relaxed">{parte.texto}</p>
          </motion.div>
        )}
      </AnimatePresence>
      {all && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Conclusion titulo="«La que ha sido llenada de gracia… y lo sigue estando»">{PALABRA.nombre}</Conclusion>
          <Ejemplo titulo="✨ Un detalle precioso">{PALABRA.efesios}</Ejemplo>
          <p className="mt-3 rounded-2xl bg-white/[0.06] p-3 text-[0.85em] leading-relaxed text-white/75">⚠️ {PALABRA.honestidad}</p>
          <Citas citas={PALABRA.citas} />
          {group && <Conversen group>Si Dios te diera un nombre según cómo te mira, ¿cuál crees que sería?</Conversen>}
        </motion.div>
      )}
    </div>
  );
}

type EstadoCaminante = "quieto" | "camina" | "peligro" | "salvado";

/** Un carril del pozo: `cae` decide si el caminante cae y lo sacan, o lo detienen antes */
function Carril({ cae, estado }: { cae: boolean; estado: EstadoCaminante }) {
  const left = estado === "quieto" ? "6%" : cae && estado === "salvado" ? "80%" : "50%";
  const y = cae && estado === "peligro" ? 34 : 0;
  return (
    <div className="relative h-24 overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#24467a_0%,#24467a_62%,#6b4a2a_62%,#5a3d22_100%)]">
      {/* Pozo */}
      <div className="absolute left-[56%] top-[60%] h-16 w-14 -translate-x-1/2 rounded-b-2xl bg-[#140b05] ring-2 ring-[#2a1a0c]" />
      {/* Caminante */}
      <motion.span
        className="absolute top-[30%] -translate-x-1/2 text-3xl"
        initial={false}
        animate={{ left, y }}
        transition={{ duration: estado === "camina" ? 1.1 : 0.6, ease: "easeInOut" }}
        aria-hidden="true"
      >
        {estado === "salvado" ? "😊" : cae && estado === "peligro" ? "😵" : "🚶"}
      </motion.span>
      {/* El rescatista */}
      {estado === "peligro" && !cae && (
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute left-[42%] top-[8%] text-2xl" aria-hidden="true">
          ✋
        </motion.span>
      )}
      {cae && estado === "peligro" && (
        <motion.span initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="absolute left-[60%] top-[6%] text-2xl" aria-hidden="true">
          🪢
        </motion.span>
      )}
      {estado === "salvado" && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute right-2 top-2 rounded-full bg-[#2fa36b] px-2.5 py-0.5 text-[0.75em] font-bold"
        >
          ✓ Salvado
        </motion.span>
      )}
    </div>
  );
}

function EscenaP1({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [answered, setAnswered] = useState(false);
  const [estado, setEstado] = useState<{ a: EstadoCaminante; b: EstadoCaminante }>({ a: "quieto", b: "quieto" });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const listos = estado.a === "salvado" && estado.b === "salvado";
  useEffect(() => {
    if (answered && listos) onReady();
  }, [answered, listos, onReady]);

  const correr = (k: "a" | "b") => {
    if (estado[k] !== "quieto") return;
    const set = (e: EstadoCaminante) => setEstado((s) => ({ ...s, [k]: e }));
    set("camina");
    timers.current.push(setTimeout(() => set("peligro"), 1150));
    timers.current.push(setTimeout(() => set("salvado"), 2600));
  };

  return (
    <div>
      <Kicker>Pregunta 1 de 3</Kicker>
      <Encuesta pregunta={P1.pregunta} conversen={P1.conversen} opciones={P1.opciones} group={group} onAnswered={() => setAnswered(true)} />
      {answered && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mt-7 font-display text-[1.3em] font-semibold">{P1.pozo.titulo} 🕳️</p>
          <p className="text-[0.9em] text-white/70">{P1.pozo.intro}</p>
          {(["a", "b"] as const).map((k) => {
            const c = P1.pozo[k];
            const e = estado[k];
            return (
              <div key={k} className="mt-4">
                <button
                  type="button"
                  onClick={() => correr(k)}
                  disabled={e !== "quieto"}
                  className="w-full text-left"
                  aria-label={`${c.nombre}: ${c.accion}`}
                >
                  <Carril cae={k === "a"} estado={e} />
                </button>
                <div className="mt-2 flex items-start gap-2">
                  <span className={`mt-0.5 rounded-full px-2.5 py-0.5 text-[0.75em] font-bold ${k === "a" ? "bg-white/15" : "bg-[#ffd36e] text-[#3b2600]"}`}>{c.nombre}</span>
                  <p className="flex-1 text-[0.9em] leading-relaxed text-white/85">
                    {e === "quieto" ? (
                      <button type="button" onClick={() => correr(k)} className="font-semibold text-[#ffd36e] underline underline-offset-4">
                        👆 Toca para ver: {c.accion.toLowerCase()}
                      </button>
                    ) : e === "salvado" ? (
                      c.texto
                    ) : (
                      "…"
                    )}
                  </p>
                </div>
              </div>
            );
          })}
          {listos && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Conclusion titulo="El mismo Salvador, dos maneras de salvar.">
                A nosotros, Jesús nos levanta después de caer. A María la sostuvo antes de caer. Por eso ella puede cantar con toda verdad: «Se alegra mi espíritu en Dios, mi
                Salvador».
              </Conclusion>
              <p className="mt-3 text-[0.8em] leading-relaxed text-white/60">{P1.pozo.origen}</p>
              <Citas citas={P1.citas} />
              <Ejemplo>{P1.ejemplo}</Ejemplo>
              <Errores items={P1.errores} titulo="⚠️ Cuidado con estos errores · tócalos" />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function EscenaP3({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [answered, setAnswered] = useState(false);
  const [par, setPar] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const [plan, setPlan] = useState(0);
  // Opciones de María desordenadas (fijas durante la escena)
  const opciones = useMemo(() => [2, 0, 3, 1].map((k) => P3.parejas[k].maria), []);
  const paresListos = par >= P3.parejas.length;
  const planListo = plan >= P3.plan.length;
  useEffect(() => {
    if (answered && paresListos && planListo) onReady();
  }, [answered, paresListos, planListo, onReady]);

  const elegir = (m: string) => {
    if (m === P3.parejas[par].maria) {
      setPar((n) => n + 1);
      setWrong(null);
    } else {
      setWrong(m);
      setTimeout(() => setWrong(null), 700);
    }
  };

  return (
    <div>
      <Kicker>Pregunta 3 de 3</Kicker>
      <Encuesta pregunta={P3.pregunta} conversen={P3.conversen} opciones={P3.opciones} group={group} onAnswered={() => setAnswered(true)} />
      {answered && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mt-7 font-display text-[1.3em] font-semibold">El plan empieza en el Génesis 🌱</p>
          <Citas citas={[{ texto: P3.genesis.texto, fuente: P3.genesis.fuente }]} />
          <Parrafo className="text-[0.95em]">{P3.genesis.explicacion}</Parrafo>

          <p className="mt-7 font-display text-[1.3em] font-semibold">Eva y María, frente a frente 🪞</p>
          <p className="text-[0.9em] text-white/70">Lo que Eva estropeó, María lo repara. Elige qué hizo María en cada caso:</p>
          <div className="mt-3 space-y-2">
            {P3.parejas.slice(0, par).map((p) => (
              <motion.div key={p.eva} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="grid grid-cols-2 gap-2 text-[0.85em]">
                <p className="rounded-xl bg-white/[0.07] p-3 text-white/75">🍎 {p.eva}</p>
                <p className="rounded-xl bg-[#2f6fc0]/40 p-3 ring-1 ring-[#8fb6e6]/50">🤍 {p.maria}</p>
              </motion.div>
            ))}
          </div>
          {!paresListos ? (
            <div className="mt-3 rounded-3xl bg-white/[0.05] p-4 ring-1 ring-white/10">
              <p className="text-[0.75em] font-bold uppercase tracking-wider text-white/60">
                Eva · {par + 1} de {P3.parejas.length}
              </p>
              <p className="mt-1 font-display text-[1.15em] font-semibold">🍎 {P3.parejas[par].eva}</p>
              <p className="mt-3 text-[0.75em] font-bold uppercase tracking-wider text-[#8fb6e6]">¿Y María?</p>
              <div className="mt-2 space-y-2">
                {opciones
                  .filter((m) => !P3.parejas.slice(0, par).some((p) => p.maria === m))
                  .map((m) => (
                    <motion.button
                      key={m}
                      type="button"
                      onClick={() => elegir(m)}
                      animate={wrong === m ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                      className={`w-full rounded-2xl p-3 text-left font-medium transition ${wrong === m ? "bg-[#c42a29]/30" : "bg-white text-[#0f2547] hover:bg-[#eef4ff]"}`}
                    >
                      🤍 {m}
                    </motion.button>
                  ))}
              </div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Citas citas={P3.citas} />

              <p className="mt-7 font-display text-[1.3em] font-semibold">El plan completo de Dios 🗺️</p>
              <div className="mt-3 space-y-2">
                {P3.plan.slice(0, plan).map((s, i) => (
                  <motion.div key={s.titulo} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3 rounded-2xl bg-white/[0.07] p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ffd36e] text-xl" aria-hidden="true">
                      {s.emoji}
                    </span>
                    <div>
                      <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#ffd36e]">Paso {i + 1}</p>
                      <p className="font-semibold">{s.titulo}</p>
                      <p className="mt-0.5 text-[0.92em] leading-relaxed text-white/85">{s.texto}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              {!planListo ? (
                <button
                  type="button"
                  onClick={() => setPlan((n) => n + 1)}
                  className="mt-3 w-full rounded-2xl border-2 border-dashed border-[#ffd36e]/60 p-4 font-semibold text-[#ffd36e] hover:bg-[#ffd36e]/10"
                >
                  {plan === 0 ? "👆 Descubre el primer paso" : "👆 Siguiente paso del plan"}
                </button>
              ) : (
                <Conclusion titulo="En María vemos hacia dónde vamos.">
                  Lo que Dios hizo en ella desde el primer instante, quiere hacerlo en cada uno de nosotros: santos e inmaculados por amor. María no es una excepción que nos
                  deja atrás: es la primera de la fila.
                </Conclusion>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function EscenaHistoria({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [seen, setSeen] = useState<Set<number>>(new Set([0]));
  const [active, setActive] = useState(0);
  const all = seen.size === HISTORIA.length;
  useEffect(() => {
    if (all) onReady();
  }, [all, onReady]);
  return (
    <div>
      <Kicker>Un poco de historia</Kicker>
      <Titulo>No es un invento de 1854</Titulo>
      <Parrafo>La Iglesia no inventó el dogma: lo reconoció después de siglos de fe, oración y estudio. Recorre la línea del tiempo tocando cada fecha.</Parrafo>
      <ol className="relative mt-5 space-y-2 border-l-2 border-[#ffd36e]/40 pl-5">
        {HISTORIA.map((h, i) => {
          const on = active === i;
          const visto = seen.has(i);
          return (
            <li key={h.año} className="relative">
              <span
                className={`absolute -left-[1.95rem] top-3 grid h-5 w-5 place-items-center rounded-full ring-4 ring-[#0f2547] ${visto ? "bg-[#ffd36e]" : "bg-white/30"}`}
                aria-hidden="true"
              >
                {visto && <Check className="h-3 w-3 text-[#3b2600]" strokeWidth={3} />}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActive(i);
                  setSeen((s) => new Set(s).add(i));
                }}
                aria-expanded={on}
                className={`w-full rounded-2xl p-3 text-left transition ${on ? "bg-white text-[#0f2547]" : "bg-white/[0.06] hover:bg-white/10"}`}
              >
                <span className={`text-[0.8em] font-bold ${on ? "text-[#1d4e8a]" : "text-[#ffd36e]"}`}>{h.año}</span>
                <span className="ml-2 font-semibold">{h.titulo}</span>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="block overflow-hidden">
                      <span className="mt-1 block leading-relaxed">{h.texto}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-center text-[0.85em] text-white/60">
        {seen.size} de {HISTORIA.length} fechas
      </p>
      {all && group && <Conversen group>¿Sabían que nuestra Asociación nació de la misma aparición que dio origen a la Medalla? ¿Qué les dice eso?</Conversen>}
    </div>
  );
}
