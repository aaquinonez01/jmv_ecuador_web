"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Search } from "lucide-react";
import Flujo, { type Paso } from "@/components/formaciones/shared/Flujo";
import {
  Chat,
  Cierre,
  Citas,
  Conclusion,
  Conversen,
  Encuesta,
  Errores,
  JuegoTarjetas,
  Kicker,
  Parrafo,
  Pausa,
  Razonamiento,
  Titulo,
} from "@/components/formaciones/shared/piezas";
import Manto, { MantoArte } from "./Manto";
import {
  COMPROMISOS,
  CONVERSEN_FINAL,
  ESTRELLAS,
  ESTRELLAS_CITA,
  FUENTES,
  JOSE,
  MARIAS,
  CALVARIO,
  ME_LLEVO,
  ORACION,
  P1,
  P2,
  P3,
  PROFUNDIZAR,
  RAZONAMIENTO,
  SLUG,
  TARJETAS,
  TITULO,
} from "./contenido";

// La formación «María, siempre Virgen» a pantalla completa (ver shared/Flujo).

type StepId =
  | "respira"
  | "estrellas"
  | "p1"
  | "toda"
  | "p2"
  | "marias"
  | "p3"
  | "jose"
  | "amar"
  | "silencio"
  | "juego"
  | "compromiso"
  | "razon"
  | "cierre";

const STEPS: Paso<StepId>[] = [
  { id: "respira", next: "Empezar" },
  { id: "estrellas", next: "Primera pregunta" },
  { id: "p1", next: "Un momento de silencio" },
  { id: "toda", next: "Segunda pregunta" },
  { id: "p2", next: "¿Quién es quién?" },
  { id: "marias", next: "Tercera pregunta" },
  { id: "p3", next: "San José" },
  { id: "jose", next: "Amar como José" },
  { id: "amar", next: "Un momento con María y José" },
  { id: "silencio", next: "¿Fiel o herejía?" },
  { id: "juego", next: "Mi compromiso" },
  { id: "compromiso", next: "Arma la conclusión" },
  { id: "razon", next: "Para terminar" },
  { id: "cierre", next: "Salir" },
];

/** Recorte del ícono para las pausas */
function ArtePausa() {
  return (
    <div className="absolute" style={{ width: "220%", height: "279%", left: "-60%", top: "-38%" }}>
      <MantoArte glow />
    </div>
  );
}

export default function Virginidad({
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
                  "María, Virgen fiel, enséñame a ser todo de Dios.",
                ]}
                onReady={r}
              />
            );
          case "estrellas":
            return <EscenaEstrellas group={group} onReady={r} />;
          case "p1":
            return <EscenaP1 group={group} onReady={r} />;
          case "toda":
            return (
              <Pausa
                key="toda"
                group={group}
                seconds={20}
                kicker="Pausa"
                title="Toda de Dios"
                art={<ArtePausa />}
                lines={[
                  "María le dio a Dios todo: su cuerpo, su tiempo, su corazón.",
                  "Y no perdió nada: lo ganó todo.",
                  "¿Qué parte de tu vida te cuesta entregarle?",
                  "En silencio, díselo a Jesús.",
                ]}
                onReady={r}
              />
            );
          case "p2":
            return <EscenaP2 group={group} onReady={r} />;
          case "marias":
            return <EscenaMarias group={group} onReady={r} />;
          case "p3":
            return (
              <Chat kicker="Pregunta 3 de 3" pregunta={P3.pregunta} conversen={P3.conversen} pasos={P3.chat} group={group} onReady={r}>
                <Conclusion titulo={P3.conclusion.titulo}>{P3.conclusion.texto}</Conclusion>
                <p className="mt-3 rounded-2xl bg-white/[0.06] p-3 text-[0.85em] leading-relaxed text-white/75">🏺 {P3.dato}</p>
                <PrimoUni />
              </Chat>
            );
          case "jose":
            return <EscenaJose group={group} onReady={r} />;
          case "amar":
            return <EscenaAmar group={group} onReady={r} />;
          case "silencio":
            return (
              <Pausa
                key="silencio"
                group={group}
                seconds={20}
                kicker="Pausa"
                title="Un momento con María y José"
                art={<ArtePausa />}
                lines={[
                  "Piensa en una persona que quieres mucho.",
                  "¿La cuidas como José cuidó a María?",
                  "Pídele a san José un corazón limpio y fuerte.",
                  "«San José, custodio de la Virgen, ruega por nosotros.»",
                ]}
                onReady={r}
              />
            );
          case "juego":
            return (
              <JuegoTarjetas
                cards={TARJETAS}
                intro="Sobre la virginidad de María y los «hermanos» de Jesús se dicen muchas cosas. ¿Cuáles son fieles a la fe de la Iglesia?"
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
                    La virginidad de María no es un detalle raro: dice que <b>Jesús</b> viene de Dios, y que un corazón entregado a Dios queda más libre para amar.
                  </>
                }
              />
            );
          case "cierre":
            return (
              <Cierre
                slug={SLUG}
                titulo="Recemos a la Virgen de las vírgenes"
                group={group}
                score={score}
                totalCards={TARJETAS.length}
                oracion={ORACION}
                imagen={<MantoArte glow />}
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

function EscenaEstrellas({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const all = found.size === ESTRELLAS.length;
  useEffect(() => {
    if (all) onReady();
  }, [all, onReady]);
  const e = ESTRELLAS.find((x) => x.id === active);
  return (
    <div>
      <Kicker>Primero, mira</Kicker>
      <Titulo>Tres estrellas en el manto</Titulo>
      <Parrafo>
        En los íconos, María lleva tres estrellas: una en la frente y una en cada hombro. ¿Te habías fijado? Toca las tres para descubrir lo que dicen.
      </Parrafo>
      <div className={`mt-5 grid items-start gap-5 ${group ? "sm:grid-cols-[minmax(0,320px)_1fr]" : ""}`}>
        <Manto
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
                <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#8a2333]">⭐ {e.cita}</p>
                <p className="font-display text-[1.3em] font-semibold">{e.titulo}</p>
                <p className="mt-2 leading-relaxed">{e.texto}</p>
              </motion.div>
            ) : (
              <motion.p key="none" className="rounded-3xl border border-dashed border-white/25 p-5 text-center text-white/70">
                👆 Toca una estrella del manto
              </motion.p>
            )}
          </AnimatePresence>
          <p className="mt-3 text-center text-[0.85em] text-white/70">
            Estrellas encendidas: <b className="text-[#ffd36e]">{found.size}</b> de {ESTRELLAS.length}
          </p>
          {all && (
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="mt-4 rounded-2xl bg-[#ffd36e]/15 p-4 text-center ring-1 ring-[#ffd36e]/50">
                <p className="font-display text-[1.6em] font-semibold tracking-wide text-[#ffd36e]" lang="el">
                  Ἀειπάρθενος
                </p>
                <p className="text-[0.9em] text-white/85">
                  <b>Aeiparthenos</b>: «siempre virgen». Así la llama la Iglesia desde hace siglos; el Concilio de Constantinopla (553) ya la nombraba así.
                </p>
              </div>
              <Citas citas={[ESTRELLAS_CITA]} />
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
  const all = seen.size === P1.figuras.length;
  useEffect(() => {
    if (answered && all) onReady();
  }, [answered, all, onReady]);
  const f = P1.figuras.find((x) => x.id === active);
  return (
    <div>
      <Kicker>Pregunta 1 de 3</Kicker>
      <Encuesta pregunta={P1.pregunta} conversen={P1.conversen} opciones={P1.opciones} group={group} onAnswered={() => setAnswered(true)} />
      {answered && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mt-7 font-display text-[1.3em] font-semibold">Dios ya lo había anunciado 📜</p>
          <p className="text-[0.9em] text-white/70">Los Padres de la Iglesia descubrieron a María en tres imágenes del Antiguo Testamento. Tócalas:</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {P1.figuras.map((x) => {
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
                  <span className="mt-1 block text-[0.75em] font-semibold leading-tight">{x.cita}</span>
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
              <div className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#1d4e8a] to-[#0d1f3d] p-5 ring-1 ring-white/15">
                <div className="flex items-center gap-3">
                  <motion.span
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.35),rgba(255,255,255,0.08))] text-2xl ring-1 ring-white/40"
                    animate={{ boxShadow: ["0 0 0 rgba(255,211,110,0)", "0 0 28px rgba(255,211,110,0.8)", "0 0 0 rgba(255,211,110,0)"] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    aria-hidden="true"
                  >
                    ☀️
                  </motion.span>
                  <p className="font-display text-[1.2em] font-semibold">{P1.luz.titulo}</p>
                </div>
                <p className="mt-3 leading-relaxed">{P1.luz.texto}</p>
              </div>
              <p className="mt-3 rounded-2xl bg-white/[0.06] p-3 text-[0.85em] leading-relaxed text-white/75">⚠️ {P1.luz.limite}</p>
              <Citas citas={P1.citas} />
              <Errores items={P1.errores} titulo="⚠️ Cuidado con estas ideas · tócalas" />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function EscenaP2({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [answered, setAnswered] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const all = seen.size === P2.pistas.length;
  useEffect(() => {
    if (answered && all) onReady();
  }, [answered, all, onReady]);
  const opciones = [
    { texto: "Otros hijos de María y José", ok: false, eco: "Eso dijo Helvidio en el siglo IV, pero la Biblia no lo dice. Sigue las pistas y verás." },
    { texto: "Parientes cercanos de Jesús", ok: true, eco: "¡Bien! Ahora comprobémoslo con la Biblia en la mano." },
    { texto: "Los apóstoles", ok: false, eco: "No: el Evangelio distingue a los «hermanos» de los apóstoles (Jn 7,5). Sigue las pistas." },
  ];
  return (
    <div>
      <Kicker>Pregunta 2 de 3</Kicker>
      <Encuesta pregunta={P2.pregunta} conversen={P2.conversen} opciones={opciones} group={group} onAnswered={() => setAnswered(true)} />
      {answered && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mt-7 font-display text-[1.3em] font-semibold">{P2.intro}</p>
          <div className="mt-3 space-y-2">
            {P2.pistas.map((p) => {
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
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${visto ? "bg-[#2fa36b]" : "bg-[#ffd36e] text-[#3b2600]"}`}>
                      {visto ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : <Search className="h-4 w-4" aria-hidden="true" />}
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold">{p.titulo}</span>
                      <span className="text-[0.8em] text-[#ffd36e]">{p.cita}</span>
                    </span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition ${on ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-4 pb-4 leading-relaxed">
                        {p.texto}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-center text-[0.85em] text-white/60">
            Pistas abiertas: {seen.size} de {P2.pistas.length}
          </p>
          {all && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Conclusion titulo={P2.conclusion.titulo}>{P2.conclusion.texto}</Conclusion>
              <p className="mt-3 rounded-2xl bg-white/[0.06] p-3 text-[0.85em] leading-relaxed text-white/75">📜 {P2.dato}</p>
              <Citas citas={P2.citas} />
              <Errores items={[P2.error]} />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}

function EscenaMarias({ group, onReady }: { group: boolean; onReady: () => void }) {
  // Las descripciones en un orden distinto al de los nombres
  const orden = useMemo(() => [2, 0, 4, 1, 3], []);
  const [k, setK] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const done = k >= orden.length;
  useEffect(() => {
    if (done) onReady();
  }, [done, onReady]);
  const actual = done ? null : MARIAS[orden[k]];
  const hechas = orden.slice(0, k).map((i) => MARIAS[i]);
  const elegir = (id: string) => {
    if (!actual) return;
    if (id === actual.id) {
      setWrong(null);
      setK((n) => n + 1);
    } else {
      setWrong(id);
      setTimeout(() => setWrong(null), 700);
    }
  };
  return (
    <div>
      <Kicker>¿Quién es quién?</Kicker>
      <Titulo>¡Cuántas Marías!</Titulo>
      <Parrafo>En el Evangelio hay varias mujeres llamadas María, y confundirlas causa muchos errores. Lee la pista y elige de qué María se trata.</Parrafo>
      {!done && actual ? (
        <div className="mt-5 rounded-3xl bg-white p-5 text-[#0f2547]">
          <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#1d4e8a]">
            Pista {k + 1} de {orden.length} · {actual.cita}
          </p>
          <p className="mt-1 font-display text-[1.3em] font-semibold leading-snug">{actual.quien}</p>
        </div>
      ) : null}
      {!done && (
        <div className="mt-3 grid gap-2">
          {MARIAS.filter((m) => !hechas.some((h) => h.id === m.id)).map((m) => (
            <motion.button
              key={m.id}
              type="button"
              onClick={() => elegir(m.id)}
              animate={wrong === m.id ? { x: [0, -8, 8, -5, 5, 0] } : {}}
              className={`flex items-center gap-3 rounded-2xl p-3 text-left font-semibold transition ${wrong === m.id ? "bg-[#c42a29]/30" : "bg-white/[0.08] hover:bg-white/[0.14]"}`}
            >
              <span className="text-2xl" aria-hidden="true">
                {m.emoji}
              </span>
              {m.nombre}
            </motion.button>
          ))}
        </div>
      )}
      {hechas.length > 0 && (
        <div className="mt-4 space-y-2">
          {hechas.map((m) => (
            <motion.div key={m.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-3 rounded-2xl bg-[#2fa36b]/15 p-3 ring-1 ring-[#2fa36b]/50">
              <span className="text-2xl" aria-hidden="true">
                {m.emoji}
              </span>
              <div>
                <p className="font-semibold">{m.nombre}</p>
                <p className="text-[0.9em] text-white/80">
                  {m.quien} · <span className="text-[#ffd36e]">{m.cita}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      {done && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Conclusion titulo="Junto a la cruz, tres Marías ✝️">{CALVARIO}</Conclusion>
          {group && <Conversen group>¿Alguna vez confundieron a María Magdalena con la Virgen, o a «la otra María» con la madre de Jesús?</Conversen>}
        </motion.div>
      )}
    </div>
  );
}

function TarjetaVolteable({ frente, atras, on, onTap, tono }: { frente: ReactNode; atras: ReactNode; on: boolean; onTap: () => void; tono: string }) {
  return (
    <button type="button" onClick={onTap} className="relative h-64 [perspective:1000px]" aria-expanded={on}>
      <motion.div className="absolute inset-0 [transform-style:preserve-3d]" initial={false} animate={{ rotateY: on ? 180 : 0 }} transition={{ duration: 0.6 }}>
        <div className={`absolute inset-0 grid place-items-center rounded-3xl p-5 text-center [backface-visibility:hidden] ${tono}`}>{frente}</div>
        <div className="absolute inset-0 grid place-items-center overflow-y-auto rounded-3xl bg-white p-5 text-center text-[#0f2547] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {atras}
        </div>
      </motion.div>
    </button>
  );
}

/** ¿Primogénito o unigénito? Dos tarjetas para voltear */
function PrimoUni() {
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const d = P3.primoUni;
  return (
    <div className="mt-7">
      <p className="font-display text-[1.3em] font-semibold">{d.titulo}</p>
      <p className="text-[0.9em] text-white/70">{d.intro}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {([
          ["primo", d.primo, "bg-gradient-to-br from-[#ffd36e] to-[#f0a81f] text-[#3b2600]", "🥇"],
          ["uni", d.uni, "bg-gradient-to-br from-[#5b8dd6] to-[#1d4e8a]", "☝️"],
        ] as const).map(([k, c, tono, emoji]) => (
          <TarjetaVolteable
            key={k}
            on={seen.has(k)}
            onTap={() => setSeen((s) => new Set(s).add(k))}
            tono={tono}
            frente={
              <div>
                <p className="text-5xl" aria-hidden="true">
                  {emoji}
                </p>
                <p className="mt-2 font-display text-[1.4em] font-bold">{c.palabra}</p>
                <p className="text-[0.85em] opacity-80">{c.cita} · toca para ver</p>
              </div>
            }
            atras={
              <div>
                <p className="font-display text-[1.1em] font-bold">{c.palabra}</p>
                <p className="mt-1 text-[0.88em] leading-relaxed">{c.texto}</p>
              </div>
            }
          />
        ))}
      </div>
      {seen.size === 2 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <Conclusion titulo="Primogénito… ¡de muchos hermanos! 💙">{d.giro}</Conclusion>
        </motion.div>
      )}
    </div>
  );
}

function EscenaJose({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [n, setN] = useState(1);
  const all = n >= JOSE.momentos.length;
  useEffect(() => {
    if (all) onReady();
  }, [all, onReady]);
  return (
    <div>
      <Kicker>El hombre que respetó a María</Kicker>
      <Titulo>San José, custodio de la Virgen</Titulo>
      <Parrafo>José amó a María de verdad, y por eso respetó siempre que ella era toda de Dios. Recorre su historia:</Parrafo>
      <ol className="relative mt-5 space-y-3 border-l-2 border-[#ffd36e]/40 pl-5">
        {JOSE.momentos.slice(0, n).map((m, i) => (
          <motion.li key={m.titulo} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="relative rounded-2xl bg-white/[0.07] p-4">
            <span className="absolute -left-[2.15rem] top-4 grid h-8 w-8 place-items-center rounded-full bg-[#ffd36e] text-lg ring-4 ring-[#0f2547]" aria-hidden="true">
              {m.emoji}
            </span>
            <p className="text-[0.75em] font-bold uppercase tracking-wider text-[#ffd36e]">
              {i + 1} · {m.cita}
            </p>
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
          👆 ¿Y luego qué hizo José?
        </button>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Conclusion titulo="José no habla ni una palabra en el Evangelio…">…pero lo dice todo con lo que hace: cuida, protege, respeta y espera. Así se ama de verdad.</Conclusion>
          {group && <Conversen group>¿Qué actitud de José les parece más difícil de vivir hoy? ¿Por qué?</Conversen>}
        </motion.div>
      )}
    </div>
  );
}

function EscenaAmar({ group, onReady }: { group: boolean; onReady: () => void }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<boolean | null>(null);
  const [ok, setOk] = useState(0);
  const done = i >= JOSE.amar.length;
  useEffect(() => {
    if (done) onReady();
  }, [done, onReady]);
  const item = JOSE.amar[i];
  const right = pick !== null && item && pick === item.si;
  return (
    <div>
      <Kicker>Y tú, ¿cómo amas?</Kicker>
      <Titulo>Amar como José</Titulo>
      <Parrafo>
        La virginidad de María y la castidad de José también hablan de ti, de tus amistades y de tu noviazgo. ¿Estas frases son amar como José?
        {group ? " Voten en comunidad antes de tocar." : ""}
      </Parrafo>
      {!done ? (
        <>
          <p className="mt-5 text-center text-[0.85em] text-white/60">
            Frase {i + 1} de {JOSE.amar.length}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-2 rounded-3xl p-5 text-center ${pick !== null ? (right ? "bg-[#e6f7ee] text-[#0f3d26]" : "bg-[#fde8e8] text-[#5a1520]") : "bg-white text-[#0f2547]"}`}
            >
              <p className="font-display text-[1.25em] font-semibold leading-snug">{item.frase}</p>
              {pick !== null && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 leading-relaxed">
                  <b>{item.si ? "💙 Así ama José. " : "✋ Eso no es amor. "}</b>
                  {item.porque}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
          {pick === null ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setPick(true);
                  if (item.si) setOk((x) => x + 1);
                }}
                className="rounded-2xl bg-[#2fa36b] px-3 py-3 font-bold"
              >
                💙 Así ama José
              </button>
              <button
                type="button"
                onClick={() => {
                  setPick(false);
                  if (!item.si) setOk((x) => x + 1);
                }}
                className="rounded-2xl bg-[#c42a29] px-3 py-3 font-bold"
              >
                ✋ Eso no es amor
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
              {i + 1 < JOSE.amar.length ? "Siguiente frase" : "Ver resultado"}
            </button>
          )}
        </>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="mt-5 text-center font-semibold">
            Acertaste {ok} de {JOSE.amar.length} 💪
          </p>
          <Conclusion titulo={JOSE.castidad.titulo}>{JOSE.castidad.texto}</Conclusion>
          <Citas citas={JOSE.citas} />
          <p className="mt-4 rounded-2xl border border-[#8fb6e6]/40 bg-[#1d4e8a]/30 p-4 text-[0.9em] leading-relaxed">🤍 {JOSE.cuidado}</p>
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
        María fue toda de Dios y José la cuidó con un corazón limpio. Elige un paso concreto para esta semana.{group ? " Cada uno lo elige en silencio, en su corazón." : ""}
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
