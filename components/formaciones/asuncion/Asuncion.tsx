"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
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
import Asunta, { AsuntaArte } from "./Asunta";
import {
  ASC,
  COMPROMISOS,
  CONVERSEN_FINAL,
  DEFINICION,
  FUENTES,
  LINEA,
  MALETA,
  ME_LLEVO,
  ORACION,
  P1,
  P2,
  P2B,
  P3,
  PROFUNDIZAR,
  RAPIDAS,
  RAZONAMIENTO,
  SENALES,
  SENALES_CITA,
  SLUG,
  TARJETAS,
  TITULO,
} from "./contenido";

// La formación «María, asunta al cielo» a pantalla completa (ver shared/Flujo).

type StepId =
  | "respira"
  | "senal"
  | "p1"
  | "asc"
  | "cuerpo"
  | "p2"
  | "linea"
  | "p2b"
  | "rapidas"
  | "p3"
  | "silencio"
  | "maleta"
  | "juego"
  | "compromiso"
  | "razon"
  | "cierre";

const STEPS: Paso<StepId>[] = [
  { id: "respira", next: "Empezar" },
  { id: "senal", next: "Primera pregunta" },
  { id: "p1", next: "¿Ascensión o Asunción?" },
  { id: "asc", next: "Un momento de silencio" },
  { id: "cuerpo", next: "Segunda pregunta" },
  { id: "p2", next: "Lo que la Iglesia siempre creyó" },
  { id: "linea", next: "¿Y por qué recién en 1950?" },
  { id: "p2b", next: "Preguntas que siempre salen" },
  { id: "rapidas", next: "Tercera pregunta" },
  { id: "p3", next: "Un momento con María" },
  { id: "silencio", next: "¿Qué llega al cielo?" },
  { id: "maleta", next: "¿Fiel o herejía?" },
  { id: "juego", next: "Mi compromiso" },
  { id: "compromiso", next: "Arma la conclusión" },
  { id: "razon", next: "Para terminar" },
  { id: "cierre", next: "Salir" },
];

/** Recorte del ícono para las pausas */
function ArtePausa() {
  return (
    <div className="absolute" style={{ width: "220%", height: "279%", left: "-60%", top: "-30%" }}>
      <AsuntaArte glow />
    </div>
  );
}

export default function Asuncion({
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
  const [compromiso, setCompromiso] = useState<string | null>(null);
  const elegido = COMPROMISOS.find((c) => c.id === compromiso);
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
                art={<ArtePausa />}
                lines={[
                  "Deja el celular quieto en tus manos.",
                  "Inhala despacio… exhala despacio.",
                  "«Ven, Espíritu Santo, abre mi mente y mi corazón.»",
                  "María, Madre que ya estás en el cielo, enséñame a mirar hacia arriba.",
                ]}
                onReady={r}
              />
            );
          case "senal":
            return <EscenaSenal group={group} onReady={r} />;
          case "p1":
            return <EscenaP1 group={group} onReady={r} />;
          case "asc":
            return <EscenaAsc group={group} onReady={r} />;
          case "cuerpo":
            return (
              <Pausa
                key="cuerpo"
                group={group}
                seconds={20}
                kicker="Pausa"
                title="Tu cuerpo también"
                art={<ArtePausa />}
                lines={[
                  "Mira tus manos un momento.",
                  "Este cuerpo no es un estorbo: Dios lo quiere para siempre.",
                  "Lo que hizo en María, lo quiere hacer en ti.",
                  "En silencio, dale gracias por tu vida.",
                ]}
                onReady={r}
              />
            );
          case "p2":
            return <EscenaP2 group={group} onReady={r} />;
          case "linea":
            return <EscenaLinea group={group} onReady={r} />;
          case "p2b":
            return (
              <Chat kicker="Una duda más" pregunta={P2B.pregunta} conversen={P2B.conversen} pasos={P2B.chat} group={group} onReady={r}>
                <Conclusion titulo={P2B.conclusion.titulo}>{P2B.conclusion.texto}</Conclusion>
                <Citas citas={[DEFINICION]} />
              </Chat>
            );
          case "rapidas":
            return <EscenaRapidas group={group} onReady={r} />;
          case "p3":
            return (
              <Chat kicker="Pregunta 3 de 3" pregunta={P3.pregunta} conversen={P3.conversen} pasos={P3.chat} group={group} onReady={r}>
                <DosTiempos />
                <Conclusion titulo={P3.clave.titulo}>{P3.clave.texto}</Conclusion>
                <CadenaOracion />
                <Ejemplo titulo="💡 Como en la tierra">{P3.escucha.ejemplo}</Ejemplo>
                <Citas citas={P3.citas} />
                <Errores items={P3.errores} titulo="⚠️ Cuidado con estas ideas · tócalas" />
              </Chat>
            );
          case "silencio":
            return (
              <Pausa
                key="silencio"
                group={group}
                seconds={20}
                kicker="Pausa"
                title="Un momento con María"
                art={<ArtePausa />}
                lines={[
                  "Piensa en alguien que quieres y que ya murió.",
                  "Si murió en Dios, está vivo para Él.",
                  "María los acompaña y nos escucha.",
                  "En silencio, encomiéndaselo a ella.",
                ]}
                onReady={r}
              />
            );
          case "maleta":
            return <EscenaMaleta group={group} onReady={r} />;
          case "juego":
            return (
              <JuegoTarjetas
                cards={TARJETAS}
                intro="Sobre la Asunción de María y sobre el cielo se dicen muchas cosas. ¿Cuáles son fieles a la fe de la Iglesia?"
                group={group}
                onDone={(ok, total) => {
                  setScore({ ok, total });
                  r();
                }}
              />
            );
          case "compromiso":
            return (
              <EscenaCompromiso
                group={group}
                elegido={compromiso}
                onPick={(c) => {
                  setCompromiso(c);
                  r();
                }}
              />
            );
          case "razon":
            return (
              <Razonamiento
                piezas={RAZONAMIENTO}
                orden={[2, 0, 3, 1]}
                kicker="Todo en cuatro pasos"
                group={group}
                onReady={r}
                final={
                  <>
                    La Asunción no es un final feliz solo para María: es la promesa de <b>Jesús</b> cumplida en una de nosotros. Ella llegó primero para mostrarnos el camino.
                  </>
                }
              />
            );
          case "cierre":
            return (
              <Cierre
                slug={SLUG}
                titulo="Recemos a nuestra Reina y Madre"
                group={group}
                score={score}
                totalCards={TARJETAS.length}
                oracion={ORACION}
                imagen={<AsuntaArte glow />}
                meLlevo={elegido && !group ? [...ME_LLEVO, `Mi compromiso: ${elegido.texto}`] : ME_LLEVO}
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

function EscenaSenal({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const all = found.size === SENALES.length;
  useEffect(() => {
    if (all) onReady();
  }, [all, onReady]);
  const e = SENALES.find((x) => x.id === active);
  return (
    <div>
      <Kicker>Primero, mira</Kicker>
      <Titulo>Una gran señal en el cielo</Titulo>
      <Parrafo>
        San Juan vio en el cielo a una mujer vestida de sol (Ap 12,1). La Iglesia ve en ella a María, llevada a la gloria. Toca los cuatro detalles del ícono para descubrir lo que dicen.
      </Parrafo>
      <div className={`mt-5 grid items-start gap-5 ${group ? "sm:grid-cols-[minmax(0,320px)_1fr]" : ""}`}>
        <Asunta
          found={found}
          active={active}
          onTap={(id) => {
            setActive(id);
            setFound((s) => new Set(s).add(id));
          }}
        />
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {e ? (
              <motion.div key={e.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-3xl bg-white p-5 text-[#0f2547]">
                <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#1d4e8a]">✨ {e.cita}</p>
                <p className="font-display text-[1.3em] font-semibold">{e.titulo}</p>
                <p className="mt-2 leading-relaxed">{e.texto}</p>
              </motion.div>
            ) : (
              <motion.p key="none" className="rounded-3xl border border-dashed border-white/25 p-5 text-center text-white/70">
                👆 Toca un detalle del ícono
              </motion.p>
            )}
          </AnimatePresence>
          <p className="mt-3 text-center text-[0.85em] text-white/70">
            Detalles descubiertos: <b className="text-[#ffd36e]">{found.size}</b> de {SENALES.length}
          </p>
          {all && (
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="mt-4 rounded-2xl bg-[#ffd36e]/15 p-4 text-center ring-1 ring-[#ffd36e]/50">
                <p className="font-display text-[1.6em] font-semibold tracking-wide text-[#ffd36e]" lang="la">
                  Assumpta est Maria
                </p>
                <p className="text-[0.9em] text-white/85">
                  «María fue llevada al cielo». Así canta la liturgia del 15 de agosto: <b>Asunción</b> viene de «asumir», ser tomada, llevada por Dios.
                </p>
              </div>
              <Citas citas={[SENALES_CITA]} />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function EscenaP1({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [answered, setAnswered] = useState(false);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const all = seen.size === P1.llevados.length;
  useEffect(() => {
    if (answered && all) onReady();
  }, [answered, all, onReady]);
  const f = P1.llevados.find((x) => x.id === active);
  return (
    <div>
      <Kicker>Pregunta 1 de 3</Kicker>
      <Encuesta pregunta={P1.pregunta} conversen={P1.conversen} opciones={P1.opciones} group={group} onAnswered={() => setAnswered(true)} />
      {answered && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mt-7 font-display text-[1.3em] font-semibold">No es la primera vez en la Biblia ☁️</p>
          <p className="text-[0.9em] text-white/70">La Escritura cuenta de otros que llegaron a Dios con su cuerpo. Tócalos:</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {P1.llevados.map((x) => {
              const on = active === x.id;
              return (
                <motion.button
                  key={x.id}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    setActive(x.id);
                    setSeen((s) => new Set(s).add(x.id));
                  }}
                  aria-pressed={on}
                  className={`relative rounded-2xl p-3 text-center transition ${on ? "bg-[#ffd36e] text-[#3b2600]" : seen.has(x.id) ? "bg-[#2fa36b]/25 ring-1 ring-[#2fa36b]" : "bg-white/[0.07] hover:bg-white/[0.12]"}`}
                >
                  {!seen.has(x.id) && <span className="absolute right-2 top-2 h-2.5 w-2.5 animate-ping rounded-full bg-white/80" />}
                  <span className="block text-4xl" aria-hidden="true">
                    {x.emoji}
                  </span>
                  <span className="mt-1 block font-semibold leading-tight">{x.titulo}</span>
                  <span className="block text-[0.72em] leading-tight opacity-80">{x.cita}</span>
                </motion.button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            {f && (
              <motion.div key={f.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-3xl bg-white p-5 text-[#0f2547]">
                <p className="font-display text-[1.2em] font-semibold">{f.titulo}</p>
                <p className="mt-1 leading-relaxed">{f.texto}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {all && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Semilla />
              <Citas citas={P1.citas} />
              <Errores items={P1.errores} titulo="⚠️ Cuidado con estas ideas · tócalas" />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

type Quien = "ascension" | "asuncion";
const NIVELES = ASC.frases.filter((f) => f.de === "asuncion").length;

/** El cielo con dos caminos: Jesús sube por sí mismo; a María la lleva la nube */
function CieloSubida({ jesus, maria }: { jesus: number; maria: number }) {
  const alto = (n: number) => `${4 + (n / NIVELES) * 50}%`;
  const llegoJ = jesus >= NIVELES;
  const llegoM = maria >= NIVELES;
  return (
    <div className="relative mt-4 h-72 overflow-hidden rounded-3xl bg-gradient-to-t from-[#8fb6e6] via-[#1d4e8a] to-[#0f2547] ring-1 ring-white/15">
      {/* El cielo, arriba */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#ffd36e]/70 to-transparent" />
      <p className="absolute inset-x-0 top-2 text-center font-display text-[1.1em] font-semibold text-[#3b2600]">☀️ El cielo</p>
      {/* Los peldaños */}
      {Array.from({ length: NIVELES }, (_, i) => (
        <div key={i} className="absolute inset-x-6 border-t border-dashed border-white/15" style={{ bottom: alto(i + 1) }} />
      ))}
      <div className="absolute inset-y-0 left-1/2 border-l border-white/10" />
      {/* Jesús: asciende por su propio poder */}
      <motion.div className="absolute left-[25%] flex -translate-x-1/2 flex-col items-center" initial={false} animate={{ bottom: alto(jesus) }} transition={{ type: "spring", stiffness: 120, damping: 14 }}>
        <motion.span
          className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#fff1b8] to-[#d9a63a] text-2xl ring-2 ring-white"
          animate={llegoJ ? { boxShadow: ["0 0 0 rgba(255,211,110,0)", "0 0 30px rgba(255,211,110,0.9)", "0 0 0 rgba(255,211,110,0)"] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          aria-hidden="true"
        >
          ✝️
        </motion.span>
        <span className="mt-1 rounded-full bg-[#c9912a] px-2 py-0.5 text-[0.7em] font-bold">⬆️ sube por su poder</span>
      </motion.div>
      {/* María: es llevada por Dios (la nube la lleva) */}
      <motion.div className="absolute left-[75%] flex -translate-x-1/2 flex-col items-center" initial={false} animate={{ bottom: alto(maria) }} transition={{ type: "spring", stiffness: 90, damping: 16 }}>
        <motion.span
          className="relative h-14 w-14 overflow-hidden rounded-full bg-[#1d4e8a] ring-2 ring-white"
          animate={llegoM ? { boxShadow: ["0 0 0 rgba(255,211,110,0)", "0 0 30px rgba(255,211,110,0.9)", "0 0 0 rgba(255,211,110,0)"] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          aria-hidden="true"
        >
          <span className="absolute" style={{ width: "220%", height: "279%", left: "-60%", top: "-22%" }}>
            <AsuntaArte glow={llegoM} />
          </span>
        </motion.span>
        <span className="-mt-1 text-3xl leading-none" aria-hidden="true">
          ☁️
        </span>
        <span className="rounded-full bg-[#3f78c4] px-2 py-0.5 text-[0.7em] font-bold">la lleva Dios</span>
      </motion.div>
      <span className="sr-only" aria-live="polite">
        Jesús: {jesus} de {NIVELES}. María: {maria} de {NIVELES}.
      </span>
    </div>
  );
}

function EscenaAsc({ group, onReady }: { group: boolean; onReady: () => void }) {
  // Cola de frases: la que se falla vuelve al final, hasta acertarlas todas
  const [cola, setCola] = useState(() => ASC.frases.map((_, i) => i));
  const [pick, setPick] = useState<Quien | null>(null);
  const [subidas, setSubidas] = useState({ ascension: 0, asuncion: 0 });
  const [fallos, setFallos] = useState(0);
  const done = cola.length === 0;
  useEffect(() => {
    if (done) onReady();
  }, [done, onReady]);
  const item = done ? null : ASC.frases[cola[0]];
  const right = pick !== null && item && pick === item.de;
  const elegir = (d: Quien) => {
    if (!item) return;
    setPick(d);
    if (d === item.de) setSubidas((s) => ({ ...s, [d]: s[d] + 1 }));
    else setFallos((x) => x + 1);
  };
  const seguir = () => {
    setCola(([primero, ...resto]) => (right ? resto : [...resto, primero]));
    setPick(null);
  };
  return (
    <div>
      <Kicker>Que no se te confundan</Kicker>
      <Titulo>¿Ascensión o Asunción?</Titulo>
      <Parrafo>
        {ASC.intro} Con cada acierto, Jesús o María suben un peldaño. ¡Llévalos a los dos hasta el cielo!
        {group ? " Voten en comunidad antes de tocar." : ""}
      </Parrafo>
      <CieloSubida jesus={subidas.ascension} maria={subidas.asuncion} />
      {item ? (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${cola[0]}-${cola.length}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-3 rounded-3xl p-5 text-center ${pick !== null ? (right ? "bg-[#e6f7ee] text-[#0f3d26]" : "bg-[#fde8e8] text-[#5a1520]") : "bg-white text-[#0f2547]"}`}
            >
              <p className="font-display text-[1.2em] font-semibold leading-snug">{item.texto}</p>
              {pick !== null && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 font-semibold">
                  {right
                    ? item.de === "ascension"
                      ? "¡Bien! Es la Ascensión: Jesús sube ⬆️"
                      : "¡Bien! Es la Asunción: Dios lleva a María ☁️"
                    : `No… es la ${item.de === "ascension" ? "Ascensión de Jesús" : "Asunción de María"}. Esta frase volverá al final.`}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
          {pick === null ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => elegir("ascension")} className="rounded-2xl bg-[#c9912a] px-3 py-3 font-bold">
                ⬆️ Ascensión
                <span className="block text-[0.75em] font-medium opacity-85">Jesús</span>
              </button>
              <button type="button" onClick={() => elegir("asuncion")} className="rounded-2xl bg-[#3f78c4] px-3 py-3 font-bold">
                ☁️ Asunción
                <span className="block text-[0.75em] font-medium opacity-85">María</span>
              </button>
            </div>
          ) : (
            <button type="button" onClick={seguir} className="mt-3 w-full rounded-2xl bg-white/15 px-4 py-3 font-semibold hover:bg-white/25">
              {cola.length > 1 || !right ? "Siguiente frase" : "¡Llegaron al cielo!"}
            </button>
          )}
        </>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="mt-4 text-center font-semibold">{fallos === 0 ? "¡Todas a la primera! 🏆" : `¡Los dos llegaron! Te equivocaste ${fallos} ${fallos === 1 ? "vez" : "veces"} en el camino 💪`}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-2xl bg-[#c9912a]/25 p-4 ring-1 ring-[#c9912a]">
              <p className="font-display text-[1.15em] font-semibold">⬆️ Jesús asciende</p>
              <p className="text-[0.85em] text-white/80">por su propio poder, porque es Dios</p>
            </div>
            <div className="rounded-2xl bg-[#3f78c4]/25 p-4 ring-1 ring-[#3f78c4]">
              <p className="font-display text-[1.15em] font-semibold">☁️ María es asunta</p>
              <p className="text-[0.85em] text-white/80">llevada por Dios, como regalo</p>
            </div>
          </div>
          <Conclusion titulo={ASC.clave.titulo}>{ASC.clave.texto}</Conclusion>
        </motion.div>
      )}
    </div>
  );
}

function EscenaP2({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [answered, setAnswered] = useState(false);
  // Las frases de María en otro orden que las del arca
  const orden = useMemo(() => [2, 0, 3, 1], []);
  const [sel, setSel] = useState<string | null>(null);
  const [hechas, setHechas] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);
  const all = hechas.size === P2.parejas.length;
  useEffect(() => {
    if (answered && all) onReady();
  }, [answered, all, onReady]);
  const tocarMaria = (pid: string) => {
    if (!sel || hechas.has(pid)) return;
    if (pid === sel) {
      setHechas((s) => new Set(s).add(pid));
      setSel(null);
    } else {
      setWrong(pid);
      setTimeout(() => setWrong(null), 700);
    }
  };
  return (
    <div>
      <Kicker>Pregunta 2 de 3</Kicker>
      <Encuesta pregunta={P2.pregunta} conversen={P2.conversen} opciones={P2.opciones} group={group} onAnswered={() => setAnswered(true)} />
      {answered && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mt-7 font-display text-[1.3em] font-semibold">Pista: el Arca de la Alianza 📦</p>
          <p className="text-[0.9em] text-white/70">San Lucas cuenta la visita de María como el viaje del arca. Une cada frase con su pareja.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="space-y-2">
              <p className="text-center text-[0.75em] font-bold uppercase tracking-wider text-[#ffd36e]">📦 El arca · 2 Samuel 6</p>
              {P2.parejas.map((p) => {
                const ok = hechas.has(p.id);
                const on = sel === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={ok}
                    onClick={() => setSel(on ? null : p.id)}
                    aria-pressed={on}
                    className={`block min-h-[5.5rem] w-full rounded-2xl p-3 text-left text-[0.85em] leading-snug transition ${
                      ok ? "bg-[#2fa36b]/25 ring-1 ring-[#2fa36b]" : on ? "bg-[#ffd36e] text-[#3b2600]" : "bg-white/[0.08] hover:bg-white/[0.14]"
                    }`}
                  >
                    {p.arca}
                    <span className="mt-1 block text-[0.85em] font-semibold opacity-75">{p.arcaCita}</span>
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              <p className="text-center text-[0.75em] font-bold uppercase tracking-wider text-[#8fb6e6]">💙 María · Lucas 1</p>
              {orden.map((k) => {
                const p = P2.parejas[k];
                const ok = hechas.has(p.id);
                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    disabled={ok}
                    onClick={() => tocarMaria(p.id)}
                    animate={wrong === p.id ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                    className={`block min-h-[5.5rem] w-full rounded-2xl p-3 text-left text-[0.85em] leading-snug transition ${
                      ok ? "bg-[#2fa36b]/25 ring-1 ring-[#2fa36b]" : wrong === p.id ? "bg-[#c42a29]/30" : sel ? "bg-white/[0.12] ring-1 ring-[#ffd36e]/50 hover:bg-white/[0.18]" : "bg-white/[0.08]"
                    }`}
                  >
                    {p.maria}
                    <span className="mt-1 block text-[0.85em] font-semibold opacity-75">{p.mariaCita}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
          <p className="mt-2 text-center text-[0.85em] text-white/60">
            {sel ? "Ahora toca su pareja en la columna de María 👉" : `Parejas encontradas: ${hechas.size} de ${P2.parejas.length}`}
          </p>
          {all && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ArcaMaria />
              <SenalCielo />
              <p className="mt-3 flex gap-3 rounded-2xl bg-[#8a5a2b]/25 p-3 text-[0.88em] leading-relaxed ring-1 ring-[#c9912a]/40">
                <span className="text-2xl" aria-hidden="true">
                  🪵
                </span>
                <span>{P2.dato}</span>
              </p>
              <PistasFlip />
              <Citas citas={P2.citas} />
              <Errores items={[P2.error]} titulo="⚠️ Cuidado con esta idea · tócala" />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function EscenaLinea({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [n, setN] = useState(1);
  const all = n >= LINEA.length;
  useEffect(() => {
    if (all) onReady();
  }, [all, onReady]);
  return (
    <div>
      <Kicker>Padres, concilios y magisterio</Kicker>
      <Titulo>Lo que la Iglesia siempre creyó</Titulo>
      <Parrafo>La Asunción no apareció de repente en 1950. Recorre la historia y mira cómo la fe del pueblo de Dios fue creciendo:</Parrafo>
      <ol className="relative mt-5 space-y-3 border-l-2 border-[#ffd36e]/40 pl-5">
        {LINEA.slice(0, n).map((m) => (
          <motion.li key={m.titulo} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="relative rounded-2xl bg-white/[0.07] p-4">
            <span className="absolute -left-[2.15rem] top-4 grid h-8 w-8 place-items-center rounded-full bg-[#ffd36e] text-lg ring-4 ring-[#0f2547]" aria-hidden="true">
              {m.emoji}
            </span>
            <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#ffd36e]">{m.fecha}</p>
            <p className="font-display text-[1.15em] font-semibold">{m.titulo}</p>
            <p className="mt-1 leading-relaxed text-white/85">{m.texto}</p>
          </motion.li>
        ))}
      </ol>
      {!all ? (
        <button
          type="button"
          onClick={() => setN((x) => x + 1)}
          className="mt-3 w-full rounded-2xl border-2 border-dashed border-[#ffd36e]/60 p-4 font-semibold text-[#ffd36e] hover:bg-[#ffd36e]/10"
        >
          👆 ¿Y después qué pasó? ({n} de {LINEA.length})
        </button>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Conclusion titulo="Unos 1400 años celebrándola…">…antes de que se proclamara como dogma. Pío XII no inventó una novedad: puso en palabras solemnes lo que toda la Iglesia ya creía y rezaba.</Conclusion>
          {group && <Conversen group>¿Qué les llama más la atención de esta historia? ¿Sabían que la fiesta del 15 de agosto es tan antigua?</Conversen>}
        </motion.div>
      )}
    </div>
  );
}

function EscenaRapidas({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const all = seen.size === RAPIDAS.length;
  useEffect(() => {
    if (all) onReady();
  }, [all, onReady]);
  return (
    <div>
      <Kicker>Seguro te las han hecho</Kicker>
      <Titulo>Preguntas que siempre salen</Titulo>
      <Parrafo>
        Ábrelas todas: así tendrás la respuesta cuando alguien te pregunte.{group ? " Antes de abrir cada una, pregunten: «¿y ustedes qué responderían?»." : ""}
      </Parrafo>
      <div className="mt-5 space-y-2">
        {RAPIDAS.map((p) => {
          const on = open === p.id;
          const visto = seen.has(p.id);
          return (
            <div key={p.id} className={`overflow-hidden rounded-2xl ring-1 transition ${visto ? "bg-[#2fa36b]/15 ring-[#2fa36b]/60" : "bg-white/[0.06] ring-white/10"}`}>
              <button
                type="button"
                onClick={() => {
                  setOpen(on ? null : p.id);
                  setSeen((s) => new Set(s).add(p.id));
                }}
                aria-expanded={on}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <span className="text-2xl" aria-hidden="true">
                  {p.emoji}
                </span>
                <span className="flex-1 font-semibold">{p.pregunta}</span>
                {visto && <Check className="h-4 w-4 shrink-0 text-[#2fa36b]" strokeWidth={3} aria-hidden="true" />}
                <ChevronDown className={`h-4 w-4 shrink-0 transition ${on ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-4 pb-4">
                    <p className="inline-block rounded-2xl rounded-tl-md bg-[#ffd36e] px-4 py-2 font-display text-[1.15em] font-bold leading-snug text-[#3b2600]">{p.corto}</p>
                    <p className="mt-2 rounded-2xl rounded-tl-md bg-white px-4 py-3 text-[0.95em] leading-relaxed text-[#0f2547]">{p.respuesta}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-center text-[0.85em] text-white/60">
        Respuestas abiertas: {seen.size} de {RAPIDAS.length}
      </p>
    </div>
  );
}

/** «¿Cómo es un cuerpo en el cielo?»: la semilla que crece al tocarla (1 Co 15,42-44) */
function Semilla() {
  const [n, setN] = useState(0);
  const etapas = P1.cuerpo.etapas;
  const planta = ["🌰", "🌱", "🌿", "🌳"][n];
  const lleno = n >= etapas.length;
  return (
    <div className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-b from-[#1d4e8a] to-[#2b5d2f] p-5 ring-1 ring-white/15">
      <p className="font-display text-[1.25em] font-semibold">{P1.cuerpo.titulo}</p>
      <p className="mt-1 leading-relaxed text-white/85">{P1.cuerpo.texto}</p>
      <div className="mt-4 grid grid-cols-[auto_1fr] items-center gap-4">
        <motion.button
          type="button"
          onClick={() => setN((x) => Math.min(x + 1, etapas.length))}
          disabled={lleno}
          whileTap={{ scale: 0.9 }}
          aria-label="Haz crecer la semilla"
          className="relative grid h-24 w-24 place-items-center rounded-full bg-[#3b2600]/40 ring-2 ring-[#ffd36e]/60"
        >
          {!lleno && <span className="absolute inset-3 animate-ping rounded-full bg-[#ffd36e]/30" />}
          <AnimatePresence mode="wait">
            <motion.span key={planta} initial={{ scale: 0.3, y: 10 }} animate={{ scale: 1, y: 0 }} className="text-5xl" aria-hidden="true">
              {planta}
            </motion.span>
          </AnimatePresence>
        </motion.button>
        <div className="space-y-2">
          {etapas.map((e, i) => (
            <div key={e.siembra} className={`rounded-2xl px-3 py-2 text-[0.9em] leading-snug transition ${i < n ? "bg-white/15" : "bg-black/15 text-white/40"}`}>
              <span className="block text-white/70">Se siembra {e.siembra}…</span>
              {i < n ? (
                <motion.b initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="block text-[#ffd36e]">
                  {e.emoji} …resucita {e.resucita}
                </motion.b>
              ) : (
                <span className="block">…?</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-[0.85em] text-white/70">{lleno ? "🌳 ¡Así será tu cuerpo… y así ya es el de María!" : "👆 Toca la semilla para verla crecer"}</p>
      {lleno && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-2xl bg-black/20 p-3 text-[0.85em] leading-relaxed text-white/80">
          ⚠️ {P1.cuerpo.limite}
        </motion.p>
      )}
    </div>
  );
}

/** Lo que guardaba el arca y lo que llevó María: se descubre fila por fila */
function ArcaMaria() {
  const [vistas, setVistas] = useState<Set<number>>(new Set());
  const pares = P2.arca.pares;
  const todas = vistas.size === pares.length;
  return (
    <div className="mt-6">
      <p className="font-display text-[1.3em] font-semibold">¿Qué llevaba el arca? ¿Y qué llevó María?</p>
      <p className="text-[0.9em] text-white/70">Toca cada tesoro del arca (Heb 9,4):</p>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-stretch gap-2">
        <p className="text-center text-[0.75em] font-bold uppercase tracking-wider text-[#ffd36e]">📦 El arca</p>
        <span />
        <p className="text-center text-[0.75em] font-bold uppercase tracking-wider text-[#8fb6e6]">💙 María</p>
        {pares.map((p, i) => {
          const on = vistas.has(i);
          return (
            <div key={p.arca} className="contents">
              <button
                type="button"
                onClick={() => setVistas((s) => new Set(s).add(i))}
                className={`rounded-2xl p-3 text-center text-[0.88em] leading-snug transition ${on ? "bg-[#c9912a]/30 ring-1 ring-[#c9912a]" : "bg-white/[0.08] ring-1 ring-[#ffd36e]/50 hover:bg-white/[0.14]"}`}
              >
                <span className="block text-3xl" aria-hidden="true">
                  {p.arcaEmoji}
                </span>
                {p.arca}
              </button>
              <span className="grid place-items-center text-xl text-white/60" aria-hidden="true">
                →
              </span>
              <div className="grid place-items-center rounded-2xl bg-white/[0.04] p-3 text-center text-[0.88em] leading-snug ring-1 ring-white/10">
                {on ? (
                  <motion.div initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0 }}>
                    <span className="block text-3xl" aria-hidden="true">
                      {p.mariaEmoji}
                    </span>
                    {p.maria}
                  </motion.div>
                ) : (
                  <span className="text-3xl text-white/30">?</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {todas && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <Conclusion titulo={P2.arca.titulo}>{P2.arca.texto}</Conclusion>
        </motion.div>
      )}
    </div>
  );
}

/** Ap 11,19 → Ap 12,1: primero el arca en el cielo, después la mujer */
function SenalCielo() {
  return (
    <div className="mt-6 rounded-3xl bg-gradient-to-b from-[#0f2547] to-[#1d4e8a] p-5 ring-1 ring-white/15">
      <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#ffd36e]">📜 {P2.apocalipsis.cita}</p>
      <p className="font-display text-[1.25em] font-semibold">{P2.apocalipsis.titulo}</p>
      <div className="mt-4 space-y-2">
        {[
          { emoji: "📦", cita: "Ap 11,19", texto: "Se abre el templo de Dios en el cielo… y aparece el arca de la alianza" },
          { emoji: "☀️", cita: "Ap 12,1", texto: "Una gran señal en el cielo: una mujer vestida del sol" },
          { emoji: "👶", cita: "Ap 12,5", texto: "Da a luz a un Hijo que regirá las naciones: ¡es Jesús!" },
        ].map((x, i) => (
          <div key={x.cita}>
            {i > 0 && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.6 }} className="text-center text-white/50" aria-hidden="true">
                ↓
              </motion.p>
            )}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.6 }}
              className="flex items-center gap-3 rounded-2xl bg-white/10 p-3"
            >
              <span className="text-3xl" aria-hidden="true">
                {x.emoji}
              </span>
              <span className="flex-1 text-[0.92em] leading-snug">{x.texto}</span>
              <span className="shrink-0 rounded-full bg-[#ffd36e]/20 px-2 py-0.5 text-[0.72em] font-bold text-[#ffd36e]">{x.cita}</span>
            </motion.div>
          </div>
        ))}
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-4 rounded-2xl bg-[#ffd36e] p-3 text-center font-display text-[1.1em] font-semibold text-[#3b2600]">
        La mujer que da a luz a Jesús… ¡está en el cielo! 👑
      </motion.p>
    </div>
  );
}

/** Otras pistas bíblicas: fichas para tocar */
function PistasFlip() {
  const [active, setActive] = useState<string | null>(null);
  const [vistas, setVistas] = useState<Set<string>>(new Set());
  const p = P2.pistas.find((x) => x.cita === active);
  return (
    <div className="mt-6">
      <p className="font-semibold">Y otras pistas que la Iglesia lee juntas 🔎</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {P2.pistas.map((x, i) => (
          <motion.button
            key={x.cita}
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              setActive(x.cita);
              setVistas((s) => new Set(s).add(x.cita));
            }}
            aria-pressed={active === x.cita}
            className={`rounded-2xl p-3 text-center transition ${active === x.cita ? "bg-[#ffd36e] text-[#3b2600]" : vistas.has(x.cita) ? "bg-[#2fa36b]/25 ring-1 ring-[#2fa36b]" : "bg-white/[0.08] hover:bg-white/[0.14]"}`}
          >
            <span className="block text-3xl" aria-hidden="true">
              {["🐍", "🙏", "📦"][i]}
            </span>
            <span className="font-bold">{x.cita}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {p && (
          <motion.p key={p.cita} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 rounded-2xl bg-white p-4 leading-relaxed text-[#0f2547]">
            {p.texto}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Hoy, al final… y María: los dos tiempos, en una línea para tocar */
function DosTiempos() {
  const [sel, setSel] = useState<string>("hoy");
  const t = P3.tiempos.find((x) => x.id === sel)!;
  const hoy = P3.tiempos[0];
  const fin = P3.tiempos[1];
  const maria = P3.tiempos[2];
  const boton = (x: typeof hoy, extra = "") => (
    <button
      type="button"
      onClick={() => setSel(x.id)}
      aria-pressed={sel === x.id}
      className={`flex flex-col items-center gap-1 rounded-2xl px-2 py-2 transition ${sel === x.id ? "bg-white text-[#0f2547]" : "bg-white/10 hover:bg-white/20"} ${extra}`}
    >
      <span className="text-3xl" aria-hidden="true">
        {x.emoji}
      </span>
      <span className="text-[0.75em] font-bold leading-tight">{x.titulo}</span>
    </button>
  );
  return (
    <div className="mt-7">
      <p className="font-display text-[1.3em] font-semibold">Dos tiempos ⏳</p>
      <p className="text-[0.9em] text-white/70">La clave para entender cómo María ya está en el cielo. Toca cada uno:</p>
      <div className="relative mt-4 rounded-3xl bg-white/[0.06] p-4 ring-1 ring-white/10">
        {/* María, por encima de los dos tiempos */}
        <div className="mx-auto w-1/2">{boton(maria, "w-full ring-2 ring-[#ffd36e]")}</div>
        <div className="mx-[22%] mt-1 h-4 rounded-t-2xl border-x-2 border-t-2 border-dashed border-[#ffd36e]/60" aria-hidden="true" />
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {boton(hoy)}
          <span className="h-1 w-10 rounded-full bg-gradient-to-r from-white/30 to-white/70 sm:w-24" aria-hidden="true" />
          {boton(fin)}
        </div>
        <p className="mt-2 text-center text-[0.72em] uppercase tracking-wider text-white/50">la historia avanza →</p>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-3 rounded-3xl p-5 ${t.id === "maria" ? "bg-gradient-to-br from-[#3f78c4] to-[#1d4e8a] ring-2 ring-[#ffd36e]" : "bg-white text-[#0f2547]"}`}
        >
          <p className="font-display text-[1.2em] font-semibold">
            {t.emoji} {t.titulo}
          </p>
          <p className="mt-1 leading-relaxed">{t.texto}</p>
          <p className={`mt-2 text-[0.8em] font-bold ${t.id === "maria" ? "text-[#ffd36e]" : "text-[#1d4e8a]"}`}>{t.cita}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** ¿Cómo nos escucha? La oración que sube: tú → María → Jesús */
function CadenaOracion() {
  const c = P3.escucha.cadena;
  return (
    <div className="mt-6 rounded-3xl bg-white/[0.07] p-5 ring-1 ring-white/10">
      <p className="font-display text-[1.2em] font-semibold">👂 {P3.escucha.titulo}</p>
      <div className="relative mt-4 grid grid-cols-3 gap-2">
        <div className="absolute inset-x-[16%] top-8 h-0.5 bg-white/20" aria-hidden="true" />
        <motion.span
          className="absolute top-[1.65rem] h-3 w-3 rounded-full bg-[#ffd36e] shadow-[0_0_12px_#ffd36e]"
          animate={{ left: ["16%", "50%", "84%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />
        {c.map((x) => (
          <div key={x.titulo} className="relative flex flex-col items-center text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-[#1d4e8a] text-3xl ring-2 ring-white/30" aria-hidden="true">
              {x.emoji}
            </span>
            <span className="mt-1 font-bold">{x.titulo}</span>
            <span className="text-[0.78em] leading-tight text-white/70">{x.texto}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 leading-relaxed text-white/85">{P3.escucha.texto}</p>
    </div>
  );
}

function EscenaMaleta({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<boolean | null>(null);
  const [ok, setOk] = useState(0);
  const [maleta, setMaleta] = useState<string[]>([]);
  const done = i >= MALETA.items.length;
  useEffect(() => {
    if (done) onReady();
  }, [done, onReady]);
  const item = MALETA.items[i];
  const right = pick !== null && item && pick === item.llega;
  const elegir = (v: boolean) => {
    setPick(v);
    if (v === item.llega) setOk((x) => x + 1);
    if (item.llega) setMaleta((m) => [...m, item.texto]);
  };
  return (
    <div>
      <Kicker>Y tú, ¿qué te llevas?</Kicker>
      <Titulo>¿Qué llega al cielo? 🧳</Titulo>
      <Parrafo>
        {MALETA.intro}
        {group ? " Voten en comunidad antes de tocar." : ""}
      </Parrafo>
      {!done ? (
        <>
          <p className="mt-5 text-center text-[0.85em] text-white/60">
            {i + 1} de {MALETA.items.length}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-2 rounded-3xl p-5 text-center ${pick !== null ? (right ? "bg-[#e6f7ee] text-[#0f3d26]" : "bg-[#fde8e8] text-[#5a1520]") : "bg-white text-[#0f2547]"}`}
            >
              <p className="font-display text-[1.25em] font-semibold leading-snug">{item.texto}</p>
              {pick !== null && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 leading-relaxed">
                  <b>{item.llega ? "☁️ Llega al cielo. " : "🏠 Se queda aquí. "}</b>
                  {item.porque}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
          {pick === null ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => elegir(true)} className="rounded-2xl bg-[#3f78c4] px-3 py-3 font-bold">
                ☁️ Llega al cielo
              </button>
              <button type="button" onClick={() => elegir(false)} className="rounded-2xl bg-white/20 px-3 py-3 font-bold">
                🏠 Se queda aquí
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setPick(null);
                setI((x) => x + 1);
              }}
              className="mt-3 w-full rounded-2xl bg-white/15 px-4 py-3 font-semibold hover:bg-white/25"
            >
              {i + 1 < MALETA.items.length ? "Siguiente" : "Ver mi maleta"}
            </button>
          )}
        </>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="mt-5 text-center font-semibold">
            Acertaste {ok} de {MALETA.items.length} 💪
          </p>
          <div className="mt-3 rounded-3xl bg-white/[0.07] p-5 ring-1 ring-[#8fb6e6]/40">
            <p className="font-display text-[1.15em] font-semibold">🧳 Tu maleta para el cielo</p>
            <ul className="mt-2 space-y-1.5">
              {maleta.map((m) => (
                <li key={m} className="flex gap-2 leading-snug">
                  <span aria-hidden="true">☁️</span> {m}
                </li>
              ))}
            </ul>
          </div>
          <Conclusion titulo={MALETA.clave.titulo}>{MALETA.clave.texto}</Conclusion>
        </motion.div>
      )}
    </div>
  );
}

function EscenaCompromiso({ group, elegido, onPick }: { group: boolean; elegido: string | null; onPick: (id: string) => void }) {
  return (
    <div>
      <Kicker>Ahora te toca a ti</Kicker>
      <Titulo>Mi compromiso</Titulo>
      <Parrafo>
        María llegó a la meta y nos espera. Elige un paso concreto para esta semana que te acerque al cielo.{group ? " Cada uno lo elige en silencio, en su corazón." : ""}
      </Parrafo>
      <div className="mt-5 grid gap-2" role="radiogroup" aria-label="Elige tu compromiso">
        {COMPROMISOS.map((c) => {
          const on = elegido === c.id;
          return (
            <motion.button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={on}
              whileTap={{ scale: 0.97 }}
              onClick={() => onPick(c.id)}
              className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left font-medium transition ${
                on ? "border-[#ffd36e] bg-[#ffd36e]/15" : "border-white/15 bg-white/[0.06] hover:bg-white/10"
              }`}
            >
              <span className="text-3xl" aria-hidden="true">
                {c.emoji}
              </span>
              <span className="flex-1">{c.texto}</span>
              {on && <Check className="h-5 w-5 shrink-0 text-[#ffd36e]" strokeWidth={3} aria-hidden="true" />}
            </motion.button>
          );
        })}
      </div>
      {elegido && !group && (
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-2xl bg-white/[0.07] p-4 text-center leading-relaxed">
          ✨ Pídele a María que te ayude a cumplirlo. Al final lo verás en «Lo que me llevo».
        </motion.p>
      )}
    </div>
  );
}
