"use client";
// Los juegos de la formación «María, Madre de Dios». Cada uno enseña una parte de la doctrina
// sin bloques de texto: se arrastra, se toca, se vota, se desliza. `onReady` desbloquea el paso.

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "framer-motion";
import { Citas, Conversen, Errores, Kicker, Parrafo, Titulo } from "@/components/formaciones/shared/piezas";
import Personaje from "@/components/calendario/vivo/Personaje";
import { IconoArte, type ErrorIcono } from "./Icono";
import { P1, P2, P3, TARJETAS } from "./contenido";

type Props = { group: boolean; onReady: () => void };

/** Nube blanca de diálogo (escenas con Vale y Mati) */
function Nube({ quien, children, lado = "izq" }: { quien: string; children: React.ReactNode; lado?: "izq" | "der" | "centro" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="relative mx-auto max-w-md rounded-[2.5rem] bg-white px-6 py-5 text-center text-[#0f2547] shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
    >
      <p className="text-[0.7em] font-bold uppercase tracking-wider text-[#2f6fbf]">{quien}</p>
      <p className="mt-1 text-[1.05em] font-semibold leading-snug">{children}</p>
      <span
        aria-hidden
        className={`absolute -bottom-3 h-6 w-6 rotate-45 bg-white ${lado === "izq" ? "left-12" : lado === "der" ? "right-12" : "left-1/2 -translate-x-1/2"}`}
      />
    </motion.div>
  );
}

/* ═══════════════ 1. Arma el ícono ═══════════════ */

const PIEZAS = [
  { id: 0, titulo: "ΜΡ", texto: "Abreviatura griega de Μήτηρ: «Madre». Y la estrella en su frente: María es siempre virgen (CIC 499)." },
  { id: 1, titulo: "ΘΥ", texto: "Abreviatura de Θεοῦ: «de Dios». Juntas dicen: ΜΡ ΘΥ, «Madre de Dios»." },
  { id: 2, titulo: "El manto rojo", texto: "El manto oscuro habla de su humanidad: María es criatura, como nosotros. La estrella del hombro: siempre virgen." },
  { id: 3, titulo: "La cruz en la aureola", texto: "Solo Jesús lleva una cruz en su aureola, con las letras Ο ΩΝ: «El que es» (Ex 3,14). IC XC: Jesucristo. ¡Ese niño es Dios!" },
  { id: 4, titulo: "La mano que señala", texto: "María no se señala a sí misma: señala a Jesús. Este ícono se llama Hodegetria, «la que muestra el camino»." },
  { id: 5, titulo: "El rollo", texto: "El Niño tiene rostro de adulto y un rollo en la mano: es pequeño, pero es la Palabra eterna de Dios (Jn 1,14)." },
];

/** Un trozo del ícono (2 columnas × 3 filas) */
function Trozo({ id }: { id: number }) {
  const col = id % 2;
  const fila = Math.floor(id / 2);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute" style={{ width: "calc(200% + 1px)", height: "calc(300% + 1px)", left: `calc(${-col * 100}% - ${col ? 0.5 : 0}px)`, top: `calc(${-fila * 100}% - ${fila ? 0.5 : 0}px)` }}>
        <IconoArte />
      </div>
    </div>
  );
}

export function ArmaIcono({ group, onReady }: Props) {
  const reduce = useReducedMotion();
  const [puestas, setPuestas] = useState<Set<number>>(new Set());
  const [sel, setSel] = useState<number | null>(null);
  const [mal, setMal] = useState<number | null>(null);
  const [ultima, setUltima] = useState<number | null>(null);
  // Orden mezclado fijo (igual en servidor y navegador)
  const bandeja = [4, 1, 5, 0, 3, 2].filter((p) => !puestas.has(p));
  const listo = puestas.size === PIEZAS.length;
  useEffect(() => {
    if (listo) onReady();
  }, [listo, onReady]);

  const ponerEn = (hueco: number) => {
    if (sel === null || puestas.has(hueco)) return;
    if (sel === hueco) {
      setPuestas((s) => new Set(s).add(hueco));
      setUltima(hueco);
      setSel(null);
    } else {
      setMal(hueco);
      setTimeout(() => setMal(null), 500);
    }
  };
  const info = ultima !== null ? PIEZAS[ultima] : null;

  return (
    <div>
      <Kicker>Primero, arma</Kicker>
      <Titulo>El ícono de la Madre de Dios</Titulo>
      <Parrafo>Toca una pieza de abajo y luego el lugar donde va. Cada pieza encajada te cuenta un secreto 🧩</Parrafo>

      <div className={`mt-4 grid items-start gap-4 ${group ? "sm:grid-cols-[minmax(0,320px)_1fr]" : ""}`}>
        {/* El marco */}
        <div className="relative mx-auto aspect-[300/380] w-full max-w-[300px] rounded-2xl bg-[#3b1016] p-0 ring-2 ring-[#e8b54d]/40">
          {listo && <div aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-[#ffd36e]/40 blur-3xl" />}
          {/* Completo: el ícono entero encima, sin uniones entre piezas */}
          {listo && (
            <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <IconoArte glow />
            </motion.div>
          )}
          <div className="grid h-full w-full grid-cols-2 grid-rows-3">
            {PIEZAS.map((p) => {
              const ok = puestas.has(p.id);
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  onClick={() => ponerEn(p.id)}
                  aria-label={ok ? p.titulo : "Lugar vacío del ícono"}
                  animate={mal === p.id ? { x: [0, -6, 6, -4, 4, 0] } : {}}
                  className={`relative overflow-hidden ${ok ? "" : sel !== null ? "border-2 border-dashed border-[#ffd36e]/70 bg-white/[0.06]" : "border border-white/10 bg-white/[0.03]"}`}
                >
                  {ok && (
                    <motion.div className="absolute inset-0" initial={reduce ? false : { scale: 1.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
                      <Trozo id={p.id} />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        <div>
          {/* La bandeja */}
          {!listo && (
            <div className="mb-3 grid grid-cols-3 gap-2">
              {bandeja.map((id) => (
                <motion.button
                  key={id}
                  layout
                  type="button"
                  onClick={() => setSel(sel === id ? null : id)}
                  aria-label={`Pieza ${id + 1}`}
                  aria-pressed={sel === id}
                  whileTap={{ scale: 0.92 }}
                  className={`relative aspect-[150/127] overflow-hidden rounded-xl ring-2 transition ${sel === id ? "-translate-y-1 ring-[#ffd36e] shadow-[0_0_18px_rgba(255,211,110,0.7)]" : "ring-white/20"}`}
                >
                  <Trozo id={id} />
                </motion.button>
              ))}
            </div>
          )}
          {/* Lo que cuenta la pieza */}
          <div className="min-h-[7.5rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              {listo ? (
                <motion.div key="fin" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-[#ffd36e]/15 p-4 text-center ring-1 ring-[#ffd36e]/50">
                  <p className="font-display text-[1.7em] font-semibold tracking-wide text-[#ffd36e]">Θεοτόκος</p>
                  <p className="text-[0.92em] text-white/90">
                    <b>Theotokos</b>: «la que dio a luz a Dios». Así la proclamó la Iglesia en Éfeso, el año 431. ¡Ahora verás cómo fue!
                  </p>
                </motion.div>
              ) : info ? (
                <motion.div key={info.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-white p-4 text-[#0f2547]">
                  <p className="font-display text-[1.2em] font-semibold">✨ {info.titulo}</p>
                  <p className="mt-1 text-[0.95em] leading-snug">{info.texto}</p>
                </motion.div>
              ) : (
                <motion.p key="nada" className="rounded-2xl border border-dashed border-white/25 p-4 text-center text-white/70">
                  👇 Elige una pieza
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-2 text-center text-[0.85em] text-white/70">
            Piezas: <b className="text-[#ffd36e]">{puestas.size}</b> de {PIEZAS.length}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════ 2. El Concilio de Éfeso ═══════════════ */

type Escena = { quien: "Mati" | "Vale" | "Nestorio" | "Cirilo"; texto: string };

const EFESO: Escena[] = [
  { quien: "Mati", texto: "¡Viajamos al año 431! Estamos en Éfeso, una ciudad junto al mar 🌊" },
  { quien: "Vale", texto: "Hay una discusión enorme: ¿cómo se debe llamar a María? Escucha a los dos." },
  { quien: "Nestorio", texto: "María es madre del hombre Jesús. Llámenla «Christotokos»: madre de Cristo. Pero de Dios… no." },
  { quien: "Cirilo", texto: "El niño que nació de María es el mismo Hijo eterno de Dios. ¡Uno solo! Por eso ella es «Theotokos»: Madre de Dios." },
  { quien: "Mati", texto: "Ahora tú eres uno de los obispos del concilio. ¡Te toca votar! 🗳️" },
];

const AVATAR: Record<Escena["quien"], string> = { Mati: "mati", Vale: "vale", Nestorio: "🧔🏻", Cirilo: "👴🏽" };

export function Efeso({ group, onReady }: Props) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [voto, setVoto] = useState<"theo" | "christo" | null>(null);
  const ganado = voto === "theo";
  useEffect(() => {
    if (ganado) onReady();
  }, [ganado, onReady]);
  const esc = EFESO[Math.min(i, EFESO.length - 1)];
  const votando = i >= EFESO.length - 1;

  return (
    <div>
      <Kicker>Viaje en el tiempo · año 431</Kicker>
      <Titulo>El Concilio de Éfeso: tú votas</Titulo>

      <div className={`relative mt-4 overflow-hidden rounded-[2rem] px-3 pb-4 pt-5 transition-colors duration-1000 ${ganado ? "bg-gradient-to-b from-[#1a0f2e] via-[#3b1d4a] to-[#7a3b1c]" : "bg-gradient-to-b from-[#3a6ea5] via-[#8fb6e6] to-[#e8d6b0]"}`}>
        {/* Las columnas de la ciudad */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-around opacity-60">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <span key={k} className="h-full w-3 rounded-t bg-[#f3e9d2]" style={{ height: `${60 + (k % 3) * 15}%` }} />
          ))}
        </div>

        {/* Las antorchas al ganar */}
        {ganado && (
          <div aria-hidden className="absolute inset-0">
            {Array.from({ length: 16 }, (_, k) => (
              <motion.span
                key={k}
                className="absolute text-2xl"
                style={{ left: `${(k * 61) % 100}%`, bottom: `${8 + ((k * 37) % 30)}%` }}
                initial={{ opacity: 0, y: 30 }}
                animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 1], y: [30, 0, -4, 0], x: [0, 6, 0] }}
                transition={{ delay: k * 0.12, duration: 2.4, repeat: reduce ? 0 : Infinity, repeatType: "mirror" }}
              >
                🔥
              </motion.span>
            ))}
          </div>
        )}

        <div className="relative min-h-[10rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            {ganado ? (
              <motion.div key="gana" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                <motion.p
                  className="font-display text-[2.4em] font-bold text-[#ffd36e] drop-shadow-[0_0_20px_rgba(255,211,110,0.9)]"
                  animate={reduce ? undefined : { scale: [1, 1.08, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                >
                  ¡Theotokos!
                </motion.p>
                <p className="mx-auto mt-1 max-w-sm text-white">
                  Esa noche, la gente de Éfeso salió a las calles con antorchas para acompañar a los obispos, feliz: ¡María es Madre de Dios! 🔥
                </p>
              </motion.div>
            ) : voto === "christo" ? (
              <Nube key="mal" quien="Vale" lado="centro">
                Mmm… si María fuera madre solo «del hombre», ¿habría dos Jesús? 🤔 Pero Jesús es uno solo. ¡Vota otra vez!
              </Nube>
            ) : (
              <Nube key={i} quien={esc.quien} lado={esc.quien === "Nestorio" || esc.quien === "Mati" ? "izq" : "der"}>
                {esc.texto}
              </Nube>
            )}
          </AnimatePresence>
        </div>

        {/* Personajes */}
        {!ganado && (
          <div className="relative mt-5 flex items-end justify-between px-4">
            {(["Nestorio", "Cirilo"] as const).map((n) => {
              const activo = esc.quien === n && !votando;
              return (
                <motion.div key={n} animate={{ scale: activo ? 1.15 : 0.95 }} className="text-center">
                  <span className="block text-5xl" aria-hidden>
                    {AVATAR[n]}
                  </span>
                  <span className="text-xs font-bold text-[#0f2547]">{n}</span>
                </motion.div>
              );
            })}
          </div>
        )}
        {ganado && (
          <div className="relative mt-4 flex justify-center gap-6">
            <Personaje id="vale" animo="feliz" className="h-24 w-auto" />
            <Personaje id="mati" animo="feliz" saluda className="h-24 w-auto" />
          </div>
        )}
      </div>

      {/* Controles */}
      <div className="mt-4">
        {!votando ? (
          <button type="button" onClick={() => setI((v) => v + 1)} className="mx-auto flex min-h-12 items-center rounded-full bg-[#ffd36e] px-6 font-bold text-[#3b2600] shadow-[0_4px_0_#9a6504]">
            Sigue 👉
          </button>
        ) : !ganado ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setVoto("christo")}
              className="rounded-2xl border-2 border-white/20 bg-white/[0.07] p-4 text-left font-semibold hover:bg-white/10"
            >
              🗳️ «Christotokos»
              <span className="block text-[0.85em] font-normal text-white/70">Madre solo del hombre Jesús</span>
            </button>
            <button
              type="button"
              onClick={() => setVoto("theo")}
              className="rounded-2xl border-2 border-[#ffd36e]/60 bg-[#ffd36e]/10 p-4 text-left font-semibold hover:bg-[#ffd36e]/20"
            >
              🗳️ «Theotokos»
              <span className="block text-[0.85em] font-normal text-white/70">Madre de Dios</span>
            </button>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <Citas citas={P1.citas.slice(0, 2)} />
            <Errores items={[P1.errores[1]]} />
          </motion.div>
        )}
      </div>
      {group && ganado && <Conversen group>¿Por qué creen que a la gente de Éfeso le importaba tanto este título?</Conversen>}
    </div>
  );
}

/* ═══════════════ 3. ¿De quién es mamá? ═══════════════ */

export function DeQuienEsMama({ group, onReady }: Props) {
  const [fase, setFase] = useState<0 | 1 | 2>(0);
  const [eco, setEco] = useState<{ ok: boolean; texto: string } | null>(null);
  useEffect(() => {
    if (fase === 2) onReady();
  }, [fase, onReady]);

  const tocar = (zona: "cuerpo" | "alma" | "persona") => {
    if (fase === 0) {
      if (zona === "persona") {
        setEco({ ok: true, texto: "¡Claro! Tu mamá es mamá de TI, de la persona entera. Una madre es madre de alguien, no de algo." });
        setTimeout(() => {
          setFase(1);
          setEco(null);
        }, 2200);
      } else if (zona === "cuerpo") setEco({ ok: false, texto: "¿Solo de tu cuerpo? ¿Le dirías eso el Día de la Madre? 😅" });
      else setEco({ ok: false, texto: "Tu alma la creó Dios directamente (CIC 366)… ¡y aun así ella es tu mamá! Busca otra respuesta." });
    } else if (fase === 1) {
      if (zona === "persona") {
        setEco({ ok: true, texto: "¡Eso es! María es madre de la Persona de Jesús. Y esa Persona es el Hijo eterno de Dios." });
        setFase(2);
      } else if (zona === "cuerpo") setEco({ ok: false, texto: "Una madre no es madre «de una parte». ¿De quién es madre María?" });
      else setEco({ ok: false, texto: "María no le dio la divinidad a Jesús… pero sí es madre de ÉL. ¿Quién es él?" });
    }
  };

  return (
    <div>
      <Kicker>Un juego de mamás</Kicker>
      <Titulo>{fase === 0 ? "Tu mamá… ¿es mamá de qué?" : "Y María… ¿es mamá de qué?"}</Titulo>
      <Parrafo>Toca la respuesta correcta en la figura 👇</Parrafo>

      <div className="relative mx-auto mt-4 grid max-w-sm place-items-center rounded-[2rem] bg-white/[0.05] p-4 ring-1 ring-white/10">
        <AnimatePresence mode="wait">
          {fase === 0 ? (
            <motion.div key="tu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative h-64 w-48">
              {/* Silueta */}
              <svg viewBox="0 0 120 160" className="h-full w-full" aria-hidden>
                <circle cx="60" cy="34" r="22" fill="#8fb6e6" />
                <path d="M20 160 C 20 100 36 70 60 70 C 84 70 100 100 100 160 Z" fill="#8fb6e6" />
              </svg>
              <motion.span className="absolute left-1/2 top-[52%] -translate-x-1/2 text-3xl" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.4, repeat: Infinity }} aria-hidden>
                💛
              </motion.span>
            </motion.div>
          ) : (
            <motion.div key="maria" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative h-64 w-[12.6rem] overflow-hidden rounded-2xl">
              <IconoArte glow={fase === 2} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4 grid w-full gap-2">
          {fase < 2 &&
            (
              [
                ["cuerpo", fase === 0 ? "🦴 De tu cuerpo" : "🦴 De la parte humana de Jesús"],
                ["alma", fase === 0 ? "💛 De tu alma" : "✨ De la divinidad"],
                ["persona", fase === 0 ? "🙋 De ti, la persona entera" : "🙋 De Jesús, la Persona: el Hijo de Dios"],
              ] as const
            ).map(([z, t]) => (
              <button key={z} type="button" onClick={() => tocar(z)} className="min-h-12 rounded-2xl bg-white px-4 py-2 text-left font-semibold text-[#0f2547] shadow-[0_3px_0_rgba(0,0,0,0.25)] active:translate-y-0.5">
                {t}
              </button>
            ))}
        </div>
      </div>

      <div className="mt-3 min-h-[4rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {eco && (
            <motion.p
              key={eco.texto}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl p-3 text-center font-medium ${eco.ok ? "bg-[#2fa36b]/25 ring-1 ring-[#2fa36b]" : "bg-[#e85d75]/20 ring-1 ring-[#e85d75]"}`}
            >
              {eco.ok ? "✅ " : "❌ "}
              {eco.texto}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {fase === 2 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <p className="mt-2 rounded-2xl bg-white/[0.06] p-3 text-[0.85em] leading-relaxed text-white/75">⚠️ {P3.limite}</p>
          <Citas citas={P3.citas} />
          <Errores items={[P3.error]} />
        </motion.div>
      )}
      {group && fase === 2 && <Conversen group>¿Una mamá es mamá de un cuerpo… o de una persona? ¿Cómo se lo explicarían a un amigo?</Conversen>}
    </div>
  );
}

/* ═══════════════ 4. El laboratorio de Calcedonia ═══════════════ */

type Exp = "mezclar" | "cambiar" | "partir" | "separar" | "mitad";

const EXPERIMENTOS: { id: Exp; boton: string; ley?: string; titulo: string; texto: string }[] = [
  { id: "mezclar", boton: "🌀 Mezclarlos", ley: "confusion", titulo: "💥 ¡Sin confusión!", texto: "No se mezclan en una sopa: Dios sigue siendo Dios y el hombre sigue siendo hombre." },
  { id: "cambiar", boton: "🪄 Convertir uno en el otro", ley: "cambio", titulo: "💥 ¡Sin cambio!", texto: "La divinidad no se vuelve humanidad, ni al revés." },
  { id: "partir", boton: "✂️ Hacer dos Jesús", ley: "division", titulo: "💥 ¡Sin división!", texto: "No son dos «alguien»: es una sola Persona, el Hijo de Dios." },
  { id: "separar", boton: "↔️ Separarlos", ley: "separacion", titulo: "💥 ¡Sin separación!", texto: "Desde la Encarnación nunca se separan: son, para siempre, del mismo Hijo." },
  { id: "mitad", boton: "➗ Mitad y mitad", titulo: "💥 ¡Tampoco!", texto: "No es 50% Dios y 50% hombre: es 100% Dios y 100% hombre." },
];

function Frasco({ color, label, x = 0, tint }: { color: string; label: string; x?: number; tint?: string }) {
  return (
    <motion.div animate={{ x }} transition={{ type: "spring", stiffness: 140, damping: 14 }} className="flex flex-col items-center">
      <svg viewBox="0 0 60 80" className="h-20 w-16" aria-hidden>
        <path d="M22 4 h16 v20 l16 40 a8 8 0 0 1 -7 12 h-34 a8 8 0 0 1 -7 -12 l16 -40 z" fill="rgba(255,255,255,0.15)" stroke="#fff" strokeWidth="2" />
        <motion.path d="M14 48 h32 l8 18 a6 6 0 0 1 -5 8 h-38 a6 6 0 0 1 -5 -8 z" animate={{ fill: tint ?? color }} />
      </svg>
      <span className="text-xs font-bold">{label}</span>
    </motion.div>
  );
}

export function Laboratorio({ group, onReady }: Props) {
  const reduce = useReducedMotion();
  const [hechos, setHechos] = useState<Set<Exp>>(new Set());
  const [ultimo, setUltimo] = useState<Exp | null>(null);
  const [unido, setUnido] = useState(false);
  const leyes = ["mezclar", "cambiar", "partir", "separar"].every((k) => hechos.has(k as Exp));
  useEffect(() => {
    if (unido) onReady();
  }, [unido, onReady]);

  const probar = (e: Exp) => {
    setUltimo(e);
    setHechos((s) => new Set(s).add(e));
  };
  const exp = EXPERIMENTOS.find((x) => x.id === ultimo);

  // Lo que muestra el tubo según el experimento
  const tubo = unido
    ? { a: "#ffd36e", b: "#f4a3a3", humo: false, grieta: false }
    : ultimo === "mezclar"
      ? { a: "#b5835a", b: "#b5835a", humo: true, grieta: false }
      : ultimo === "cambiar"
        ? { a: "#f4a3a3", b: "#f4a3a3", humo: true, grieta: false }
        : ultimo === "partir" || ultimo === "mitad"
          ? { a: "#ffd36e", b: "#f4a3a3", humo: true, grieta: true }
          : null;

  return (
    <div>
      <Kicker>Laboratorio · año 451</Kicker>
      <Titulo>¿Cómo es Jesús Dios y hombre a la vez?</Titulo>
      <Parrafo>
        Eres científico 🧪. Intenta los experimentos «prohibidos» y descubre las 4 leyes del Concilio de Calcedonia. Cuando las tengas, ¡haz la unión correcta!
      </Parrafo>

      <div className="relative mt-4 overflow-hidden rounded-[2rem] bg-[#0b1733] p-4 ring-1 ring-white/10">
        <div className="flex items-end justify-center gap-4">
          <Frasco color="#ffd36e" label="✨ Dios" x={ultimo === "separar" && !unido ? -30 : 0} tint={ultimo === "cambiar" && !unido ? "#f4a3a3" : undefined} />
          {/* El tubo: «Jesús» */}
          <div className="relative flex flex-col items-center">
            <motion.div
              className="relative h-36 w-16 overflow-hidden rounded-b-full border-4 border-white/80 bg-white/5"
              animate={tubo?.grieta && !reduce ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {tubo && (
                <>
                  <motion.div className="absolute inset-x-0 bottom-0 h-1/2" animate={{ backgroundColor: tubo.b }} />
                  <motion.div className="absolute inset-x-0 bottom-1/2 h-[40%]" animate={{ backgroundColor: tubo.a }} />
                </>
              )}
              {tubo?.grieta && <span className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[#0b1733]" />}
              {unido && <motion.div className="absolute inset-0" animate={{ boxShadow: ["0 0 0px #ffd36e", "0 0 30px #ffd36e", "0 0 0px #ffd36e"] }} transition={{ duration: 1.6, repeat: Infinity }} />}
            </motion.div>
            {tubo?.humo &&
              !reduce &&
              [0, 1, 2].map((k) => (
                <motion.span
                  key={`${ultimo}-${k}`}
                  aria-hidden
                  className="absolute -top-4 text-2xl"
                  initial={{ opacity: 0.9, y: 0, x: (k - 1) * 14 }}
                  animate={{ opacity: 0, y: -50 }}
                  transition={{ duration: 1.4, delay: k * 0.2 }}
                >
                  💨
                </motion.span>
              ))}
            <span className="mt-1 rounded-full bg-white px-3 py-0.5 text-xs font-bold text-[#0f2547]">Jesús</span>
          </div>
          <Frasco color="#f4a3a3" label="🙂 Hombre" x={ultimo === "separar" && !unido ? 30 : 0} />
        </div>

        <div className="mt-3 min-h-[5.5rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            {unido ? (
              <motion.div key="unido" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-[#ffd36e] p-3 text-center text-[#3b2600]">
                <p className="font-display text-[1.2em] font-bold">✨ ¡Unión perfecta!</p>
                <p>Una sola Persona, el Hijo de Dios, con dos naturalezas completas: 100% Dios y 100% hombre.</p>
              </motion.div>
            ) : exp ? (
              <motion.div key={exp.id + hechos.size} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-[#e85d75]/25 p-3 text-center ring-1 ring-[#e85d75]">
                <p className="font-display text-[1.15em] font-bold">{exp.titulo}</p>
                <p className="text-[0.95em]">{exp.texto}</p>
              </motion.div>
            ) : (
              <p className="p-3 text-center text-white/60">👇 Elige un experimento</p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {!unido && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {EXPERIMENTOS.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => probar(e.id)}
              className={`min-h-12 rounded-2xl px-3 py-2 text-[0.9em] font-semibold ${hechos.has(e.id) ? "bg-white/10 text-white/60 line-through" : "bg-white/[0.12] hover:bg-white/20"}`}
            >
              {e.boton}
            </button>
          ))}
          <motion.button
            type="button"
            disabled={!leyes}
            onClick={() => setUnido(true)}
            animate={leyes && !reduce ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="min-h-12 rounded-2xl bg-[#ffd36e] px-3 py-2 text-[0.9em] font-bold text-[#3b2600] disabled:opacity-30"
          >
            {leyes ? "✨ Unir en una sola Persona" : "🔒 Unir (descubre las 4 leyes)"}
          </motion.button>
        </div>
      )}

      {/* Las 4 leyes */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {P2.calcedonia.map((c) => {
          const ok = EXPERIMENTOS.some((e) => e.ley === c.id && hechos.has(e.id));
          return (
            <span key={c.id} className={`rounded-xl px-3 py-2 text-center text-[0.85em] font-semibold ${ok ? "bg-[#2fa36b]/30 ring-1 ring-[#2fa36b]" : "bg-white/[0.05] text-white/40"}`}>
              {ok ? `✓ ${c.nombre}` : "🔒 ley secreta"}
            </span>
          );
        })}
      </div>

      {unido && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <Citas citas={P2.citas} />
          <Errores items={P2.errores} />
        </motion.div>
      )}
      {group && unido && <Conversen group>{P2.conversen}</Conversen>}
    </div>
  );
}

/* ═══════════════ 5. El detector de herejías ═══════════════ */

const HEREJIA = /(arrianismo|nestorianismo|docetismo|adopcionismo|monofisismo)/i;

export function Detector({ onDone }: { group: boolean; onDone: (ok: number, total: number) => void }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(0);
  const [racha, setRacha] = useState(0);
  const [mejor, setMejor] = useState(0);
  const [eco, setEco] = useState<{ bien: boolean; texto: string; boom?: string } | null>(null);
  const [seg, setSeg] = useState(0);
  const x = useMotionValue(0);
  const rot = useTransform(x, [-200, 200], [-18, 18]);
  const fielOp = useTransform(x, [20, 120], [0, 1]);
  const herOp = useTransform(x, [-120, -20], [1, 0]);
  const total = TARJETAS.length;
  const fin = i >= total;
  const avisado = useRef(false);

  useEffect(() => {
    if (fin) return;
    const t = setInterval(() => setSeg((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [fin]);
  useEffect(() => {
    if (fin && !avisado.current) {
      avisado.current = true;
      onDone(ok, total);
    }
  }, [fin, ok, total, onDone]);

  const decidir = (fiel: boolean) => {
    if (fin || eco) return;
    const c = TARJETAS[i];
    const bien = c.fiel === fiel;
    const boom = !c.fiel && bien ? (c.porque.match(HEREJIA)?.[1] ?? "") : undefined;
    if (bien) {
      setOk((v) => v + 1);
      setRacha((r) => {
        setMejor((m) => Math.max(m, r + 1));
        return r + 1;
      });
    } else setRacha(0);
    setEco({ bien, texto: c.porque, boom });
    setTimeout(
      () => {
        setEco(null);
        x.set(0);
        setI((v) => v + 1);
      },
      reduce ? 1200 : 2100,
    );
  };

  const soltar = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 100) decidir(true);
    else if (info.offset.x < -100) decidir(false);
  };

  const c = TARJETAS[Math.min(i, total - 1)];

  return (
    <div>
      <Kicker>Detector de herejías 🚨</Kicker>
      <Titulo>¿Fiel o herejía?</Titulo>
      <Parrafo>
        Desliza la tarjeta: a la <b className="text-[#7fe0ae]">derecha si es fiel ✅</b>, a la <b className="text-[#ff8fa3]">izquierda si es herejía ❌</b>. ¡Atrapa todas!
      </Parrafo>

      <div className="mt-3 flex items-center justify-between text-[0.9em] font-semibold">
        <span>
          🎯 {ok}/{total}
        </span>
        <span className={racha >= 3 ? "text-[#ffd36e]" : ""}>🔥 Racha {racha}</span>
        <span>⏱️ {seg}s</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/15" aria-hidden>
        <div className="h-full rounded-full bg-[#ffd36e] transition-all" style={{ width: `${(i / total) * 100}%` }} />
      </div>

      <div className="relative mx-auto mt-5 h-72 max-w-sm" aria-live="polite">
        {fin ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grid h-full place-items-center rounded-[2rem] bg-white p-6 text-center text-[#0f2547]">
            <div>
              <p className="text-5xl" aria-hidden>
                {ok === total ? "🏆" : ok >= total * 0.7 ? "🥇" : "💪"}
              </p>
              <p className="mt-2 font-display text-[1.6em] font-bold">
                {ok} de {total}
              </p>
              <p className="mt-1">Mejor racha: 🔥 {mejor} · Tiempo: {seg}s</p>
              <p className="mt-2 text-[0.9em] text-[#1d4e8a]">{ok === total ? "¡Detector perfecto! Ninguna herejía se escapó." : "¡Bien! Ya sabes detectar las trampas más comunes."}</p>
            </div>
          </motion.div>
        ) : (
          <>
            {/* La que viene detrás */}
            {i + 1 < total && <div className="absolute inset-0 translate-y-3 scale-95 rounded-[2rem] bg-white/30" aria-hidden />}
            <motion.div
              key={i}
              drag={eco ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.9}
              onDragEnd={soltar}
              style={{ x, rotate: rot }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={eco ? { x: eco.bien === c.fiel ? 0 : 0, scale: 1, opacity: 1 } : { scale: 1, opacity: 1 }}
              className="absolute inset-0 grid cursor-grab touch-none place-items-center rounded-[2rem] bg-white p-6 text-center text-[#0f2547] shadow-2xl active:cursor-grabbing"
            >
              <motion.span style={{ opacity: fielOp }} className="absolute left-4 top-4 rounded-lg border-2 border-[#2fa36b] px-2 py-0.5 text-sm font-black text-[#2fa36b]">
                FIEL ✅
              </motion.span>
              <motion.span style={{ opacity: herOp }} className="absolute right-4 top-4 rounded-lg border-2 border-[#e85d75] px-2 py-0.5 text-sm font-black text-[#e85d75]">
                HEREJÍA ❌
              </motion.span>
              <p className="font-display text-[1.35em] font-semibold leading-snug">«{c.frase}»</p>

              <AnimatePresence>
                {eco && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className={`absolute inset-0 grid place-items-center rounded-[2rem] p-5 text-center text-white ${eco.bien ? "bg-[#2fa36b]" : "bg-[#e85d75]"}`}
                  >
                    <div>
                      {eco.boom !== undefined && (
                        <motion.p initial={{ scale: 0.3 }} animate={{ scale: [0.3, 1.3, 1] }} className="text-4xl font-black uppercase" aria-hidden>
                          💥
                        </motion.p>
                      )}
                      <p className="font-display text-[1.3em] font-bold">
                        {eco.boom ? `¡Atrapaste al ${eco.boom.toLowerCase()}!` : eco.boom === "" ? "¡Trampa atrapada!" : eco.bien ? "¡Bien! ✅" : "¡Ups! ❌"}
                      </p>
                      <p className="mt-1 text-[0.95em] leading-snug">{eco.texto}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </div>

      {!fin && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => decidir(false)} disabled={!!eco} className="min-h-12 rounded-2xl bg-[#e85d75] font-bold text-white disabled:opacity-50">
            ❌ Herejía
          </button>
          <button type="button" onClick={() => decidir(true)} disabled={!!eco} className="min-h-12 rounded-2xl bg-[#2fa36b] font-bold text-white disabled:opacity-50">
            ✅ Fiel
          </button>
        </div>
      )}
    </div>
  );
}

/* ═══════════════ 6. Encuentra los 5 errores ═══════════════ */

const ERRORES: { id: ErrorIcono; x: number; y: number; r: number; titulo: string; texto: string }[] = [
  { id: "thea", x: 48, y: 60, r: 40, titulo: "Dice ΘΕΑ: «diosa»", texto: "El ícono verdadero dice ΜΡ ΘΥ: «Madre de Dios». María NO es diosa: es criatura." },
  { id: "cruz", x: 205, y: 176, r: 40, titulo: "Falta la cruz en la aureola del Niño", texto: "Solo Jesús la lleva, con «El que es»: el Niño es Dios." },
  { id: "mano", x: 128, y: 288, r: 40, titulo: "María ya no señala a Jesús", texto: "Toda su grandeza viene de su Hijo: ella siempre nos lleva a Él." },
  { id: "rollo", x: 237, y: 268, r: 34, titulo: "Falta el rollo", texto: "El Niño es la Palabra eterna de Dios hecha carne (Jn 1,14)." },
  { id: "estrellas", x: 140, y: 78, r: 34, titulo: "Faltan las estrellas", texto: "Recuerdan que María es siempre virgen (CIC 499)." },
];
const TODOS_ERRORES = new Set<ErrorIcono>(ERRORES.map((e) => e.id));

export function CincoErrores({ group, onReady }: Props) {
  const [hallados, setHallados] = useState<Set<ErrorIcono>>(new Set());
  const [ultimo, setUltimo] = useState<ErrorIcono | null>(null);
  const [falla, setFalla] = useState<{ x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const listo = hallados.size === ERRORES.length;
  useEffect(() => {
    if (listo) onReady();
  }, [listo, onReady]);

  const tocar = (ev: React.MouseEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((ev.clientX - r.left) / r.width) * 300;
    const y = ((ev.clientY - r.top) / r.height) * 380;
    const e = ERRORES.find((er) => !hallados.has(er.id) && Math.hypot(er.x - x, er.y - y) < er.r);
    if (e) {
      setHallados((s) => new Set(s).add(e.id));
      setUltimo(e.id);
    } else {
      setFalla({ x: (x / 300) * 100, y: (y / 380) * 100 });
      setTimeout(() => setFalla(null), 600);
    }
  };
  const info = ERRORES.find((e) => e.id === ultimo);

  return (
    <div>
      <Kicker>Ojo de detective 🔎</Kicker>
      <Titulo>Encuentra los 5 errores</Titulo>
      <Parrafo>Alguien pintó un ícono «falso». Compáralo con el verdadero y toca en el falso cada error.</Parrafo>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <p className="mb-1 text-center text-[0.8em] font-bold text-[#7fe0ae]">✅ Verdadero</p>
          <div className="aspect-[300/380] w-full">
            <IconoArte />
          </div>
        </div>
        <div>
          <p className="mb-1 text-center text-[0.8em] font-bold text-[#ff8fa3]">❌ Falso · toca aquí</p>
          <div ref={box} onClick={tocar} className="relative aspect-[300/380] w-full cursor-crosshair" role="button" aria-label="Ícono falso: toca donde veas un error">
            <IconoArte err={TODOS_ERRORES} />
            {ERRORES.filter((e) => hallados.has(e.id)).map((e) => (
              <motion.span
                key={e.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#e85d75]"
                style={{ left: `${(e.x / 300) * 100}%`, top: `${(e.y / 380) * 100}%`, width: `${((e.r * 1.4) / 300) * 100}%`, aspectRatio: "1" }}
              />
            ))}
            {falla && (
              <motion.span
                initial={{ opacity: 1, scale: 0.5 }}
                animate={{ opacity: 0, scale: 1.4 }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xl"
                style={{ left: `${falla.x}%`, top: `${falla.y}%` }}
                aria-hidden
              >
                ✖️
              </motion.span>
            )}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center font-semibold">
        Errores: <b className="text-[#ffd36e]">{hallados.size}</b> de {ERRORES.length}
      </p>
      <div className="mt-2 min-h-[5rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {listo ? (
            <motion.div key="fin" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-[#ffd36e] p-4 text-center text-[#3b2600]">
              <p className="font-display text-[1.2em] font-bold">🕵️ ¡Detective experto!</p>
              <p>Cada detalle de un ícono es una enseñanza. Por eso hay que mirarlos bien.</p>
            </motion.div>
          ) : info ? (
            <motion.div key={info.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-white p-4 text-[#0f2547]">
              <p className="font-semibold">🔴 {info.titulo}</p>
              <p className="text-[0.95em]">{info.texto}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      {group && listo && <Conversen group>¿Qué error les pareció más grave? ¿Por qué?</Conversen>}
    </div>
  );
}

/* ═══════════════ 7. Escape room: 3 candados ═══════════════ */

const CANDADOS: { pista: string; ruedas: string[][]; codigo: string[]; abre: string }[] = [
  { pista: "¿En qué año el Concilio de Éfeso llamó a María «Theotokos»?", ruedas: [["1", "2", "3", "4", "5"], ["0", "1", "2", "3", "4"], ["0", "1", "2", "3", "4"]], codigo: ["4", "3", "1"], abre: "¡Año 431!" },
  {
    pista: "En Jesús: ¿cuántas Personas? ¿Cuántas naturalezas?",
    ruedas: [["1", "2", "3"], ["1", "2", "3"]],
    codigo: ["1", "2"],
    abre: "Una Persona, dos naturalezas",
  },
  {
    pista: "Arma el título griego de María, sílaba por sílaba",
    ruedas: [["CHRIS", "THEO", "AN"], ["TA", "TO", "TE"], ["MOS", "KIA", "KOS"]],
    codigo: ["THEO", "TO", "KOS"],
    abre: "THEOTOKOS",
  },
];

export function Escape({ group, onReady }: Props) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0); // candado actual
  const [pos, setPos] = useState<number[]>(() => CANDADOS[0].ruedas.map(() => 0));
  const [error, setError] = useState(false);
  const fin = n >= CANDADOS.length;
  useEffect(() => {
    if (fin) onReady();
  }, [fin, onReady]);
  const cand = CANDADOS[Math.min(n, CANDADOS.length - 1)];

  const girar = (k: number) => setPos((p) => p.map((v, j) => (j === k ? (v + 1) % cand.ruedas[k].length : v)));
  const probar = () => {
    const ok = cand.ruedas.every((r, k) => r[pos[k]] === cand.codigo[k]);
    if (ok) {
      const sig = n + 1;
      setN(sig);
      if (sig < CANDADOS.length) setPos(CANDADOS[sig].ruedas.map(() => 0));
    } else {
      setError(true);
      setTimeout(() => setError(false), 600);
    }
  };

  return (
    <div>
      <Kicker>Escape room 🔐</Kicker>
      <Titulo>Abre los 3 candados</Titulo>
      <Parrafo>Gira las ruedas (tócalas) hasta formar la clave y prueba. Todo lo que necesitas ya lo viste.</Parrafo>

      <div className="mt-4 flex justify-center gap-4 text-4xl" aria-label={`Candados abiertos: ${Math.min(n, 3)} de 3`}>
        {CANDADOS.map((_, k) => (
          <motion.span key={k} animate={k < n && !reduce ? { rotate: [0, -15, 0], scale: [1, 1.3, 1] } : {}} aria-hidden>
            {k < n ? "🔓" : "🔒"}
          </motion.span>
        ))}
      </div>

      {!fin ? (
        <motion.div key={n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-4 max-w-sm rounded-[2rem] bg-gradient-to-b from-[#3a3f4b] to-[#1c1f26] p-5 ring-2 ring-[#9aa3b2]/40">
          <p className="text-center text-[0.8em] font-bold uppercase tracking-wider text-[#ffd36e]">Candado {n + 1}</p>
          <p className="mt-1 text-center font-semibold">{cand.pista}</p>
          <motion.div className="mt-4 flex justify-center gap-2" animate={error ? { x: [0, -8, 8, -6, 6, 0] } : {}}>
            {cand.ruedas.map((r, k) => (
              <button
                key={k}
                type="button"
                onClick={() => girar(k)}
                aria-label={`Rueda ${k + 1}: ${r[pos[k]]}. Toca para girar`}
                className="flex min-h-20 min-w-16 flex-col items-center justify-center rounded-xl bg-[#0f1115] px-2 font-mono text-[1.4em] font-bold text-[#ffd36e] shadow-inner ring-1 ring-white/20"
              >
                <span className="text-[0.5em] text-white/40" aria-hidden>
                  ▲
                </span>
                <AnimatePresence mode="popLayout">
                  <motion.span key={r[pos[k]]} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }}>
                    {r[pos[k]]}
                  </motion.span>
                </AnimatePresence>
              </button>
            ))}
          </motion.div>
          <button type="button" onClick={probar} className="mx-auto mt-4 flex min-h-12 items-center rounded-full bg-[#ffd36e] px-6 font-bold text-[#3b2600] shadow-[0_4px_0_#9a6504]">
            🗝️ Probar clave
          </button>
          {n > 0 && <p className="mt-3 text-center text-[0.85em] text-[#7fe0ae]">✓ {CANDADOS[n - 1].abre}</p>}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 text-center">
          <div className="flex justify-center gap-1" aria-label="Theotokos">
            {"ΘΕΟΤΟΚΟΣ".split("").map((l, k) => (
              <motion.span
                key={k}
                initial={{ y: -40, opacity: 0, rotate: -20 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: k * 0.15, type: "spring", stiffness: 260, damping: 14 }}
                className="grid h-12 w-9 place-items-center rounded-lg bg-[#ffd36e] font-display text-[1.6em] font-bold text-[#3b2600] shadow-[0_4px_0_#9a6504]"
                aria-hidden
              >
                {l}
              </motion.span>
            ))}
          </div>
          <p className="mt-4 font-display text-[1.3em] font-semibold">¡Escapaste! 🎉</p>
          <p className="text-white/85">Θεοτόκος: «la que dio a luz a Dios». Ese es el título más grande de María.</p>
        </motion.div>
      )}
      {group && fin && <Conversen group>¿Qué clave les costó más? ¿Por qué?</Conversen>}
    </div>
  );
}

/* ═══════════════ 8. El mapa de la paz ═══════════════ */

const LUGARES = [
  { id: "ucrania", nombre: "Ucrania", x: 54, y: 18 },
  { id: "tierra-santa", nombre: "Tierra Santa", x: 66, y: 34 },
  { id: "sudan", nombre: "Sudán", x: 50, y: 50 },
  { id: "haiti", nombre: "Haití", x: 20, y: 36 },
  { id: "myanmar", nombre: "Myanmar", x: 84, y: 48 },
  { id: "ecuador", nombre: "Ecuador", x: 28, y: 58 },
  { id: "familia", nombre: "Mi familia", x: 40, y: 78 },
  { id: "grupo", nombre: "Mi grupo JMV", x: 64, y: 78 },
];

/** Continentes muy simplificados (solo para dar idea de mapa) */
function Continentes() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
      <g fill="#2f6f5a" opacity="0.55">
        <path d="M8 22 C14 14 30 14 34 22 C36 30 30 36 26 42 C22 44 18 40 14 34 C10 30 6 28 8 22 Z" />
        <path d="M24 48 C30 46 34 52 32 60 C30 68 28 72 26 72 C22 66 20 56 24 48 Z" />
        <path d="M46 20 C52 16 62 18 64 24 C62 28 56 30 50 30 C46 28 44 24 46 20 Z" />
        <path d="M48 34 C54 32 62 36 60 46 C58 56 54 60 52 60 C48 54 46 44 48 34 Z" />
        <path d="M62 20 C72 14 88 18 90 28 C90 36 82 42 74 44 C68 42 64 34 62 28 Z" />
        <path d="M78 54 C84 52 90 56 88 62 C84 64 80 62 78 58 Z" />
      </g>
    </svg>
  );
}

export function MapaPaz({ group, onReady }: Props) {
  const reduce = useReducedMotion();
  const [velas, setVelas] = useState<Set<string>>(new Set());
  const [ultima, setUltima] = useState<string | null>(null);
  const listo = velas.size >= 3;
  useEffect(() => {
    if (listo) onReady();
  }, [listo, onReady]);
  const lugar = useMemo(() => LUGARES.find((l) => l.id === ultima), [ultima]);

  return (
    <div>
      <Kicker>1 de enero · Jornada Mundial de la Paz 🕊️</Kicker>
      <Titulo>Enciende velas por la paz</Titulo>
      <Parrafo>
        Desde 1968, cada 1 de enero el Papa invita al mundo a rezar por la paz, de la mano de la Madre de Dios. Toca las velas y enciende al menos 3.
      </Parrafo>

      <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#0b1733] to-[#163a68] ring-1 ring-white/10">
        <Continentes />
        {LUGARES.map((l) => {
          const on = velas.has(l.id);
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                setVelas((s) => new Set(s).add(l.id));
                setUltima(l.id);
              }}
              aria-pressed={on}
              aria-label={`Encender una vela por ${l.nombre}`}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
            >
              <span className="relative text-2xl">
                {on ? (
                  <>
                    <motion.span
                      aria-hidden
                      className="absolute -inset-3 rounded-full bg-[#ffd36e]/50 blur-md"
                      animate={reduce ? undefined : { opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                    <span className="relative">🕯️</span>
                  </>
                ) : (
                  <span className="opacity-60 grayscale">🕯️</span>
                )}
              </span>
              <span className={`whitespace-nowrap rounded-full px-1.5 text-[0.62em] font-bold ${on ? "bg-[#ffd36e] text-[#3b2600]" : "bg-white/15 text-white"}`}>{l.nombre}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-2 text-center text-[0.9em]">
        Velas encendidas: <b className="text-[#ffd36e]">{velas.size}</b>
      </p>
      <div className="mt-2 min-h-[4rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {lugar && (
            <motion.div key={lugar.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-white/[0.08] p-3 text-center">
              🙏 <i>«Santa María, Madre de Dios, Reina de la paz, ruega por {lugar.id === "familia" ? "mi familia" : lugar.id === "grupo" ? "mi grupo" : lugar.nombre}.»</i>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {listo && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 rounded-2xl bg-[#ffd36e]/15 p-3 text-center ring-1 ring-[#ffd36e]/40">
          La paz empieza cerca: en tu casa, en tu grupo, en tus palabras. ✨
        </motion.p>
      )}
      {group && listo && <Conversen group>¿Por qué lugar del mundo quieren rezar juntos hoy? ¿Y qué gesto de paz pueden hacer esta semana?</Conversen>}
    </div>
  );
}
