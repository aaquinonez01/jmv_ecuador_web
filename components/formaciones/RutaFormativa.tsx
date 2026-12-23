"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Hand,
  HeartHandshake,
  MonitorPlay,
  PauseCircle,
  Sparkles,
  Trophy,
} from "lucide-react";
import { FiestaButton, FiestaStyles } from "@/components/fiestas/ui";
import AuthDialog from "@/components/fiestas/AuthDialog";
import { hasSession } from "@/lib/fiestas/api";
import { getLessonMine, type LessonMine } from "@/lib/formaciones/api";
import ArteFormacion from "./ArteFormacion";
import {
  HUB_HREF,
  abierta,
  arteDe,
  ejeDe,
  hrefFormacion,
  puntosDe,
  type Ruta,
} from "./catalogo";

// /formacion/interactivas/<ruta>: una ruta formativa (p. ej. la Ruta mariana) como un camino de
// estaciones, con el avance de quien tiene sesión, por qué formarse, cómo funciona y el modo reunión.
// Todo lo de la ruta viene del catálogo administrable.

const POR_QUE = [
  {
    titulo: "Para dar razón de tu fe",
    texto:
      "San Pedro nos pide estar siempre listos para responder a quien nos pregunte por nuestra esperanza (1 Pe 3,15). Cuando te pregunten por tu fe, vas a saber qué decir.",
    emoji: "💬",
  },
  {
    titulo: "Porque no se ama lo que no se conoce",
    texto:
      "Cuanto más conoces, más amas. Y quien ama de verdad termina siempre más cerca de Jesús.",
    emoji: "💙",
  },
  {
    titulo: "Para que Cristo se forme en ti",
    texto:
      "La formación no es acumular datos: es dejar que Jesús vaya tomando forma en tu vida (Gál 4,19).",
    emoji: "🌱",
  },
];

const PASOS = [
  {
    icon: Hand,
    titulo: "Toca y descubre",
    texto: "Íconos, medallas y palabras que esconden un mensaje.",
  },
  {
    icon: Sparkles,
    titulo: "Responde y juega",
    texto: "Preguntas reales, juegos y el reto «¿Fiel o herejía?».",
  },
  {
    icon: PauseCircle,
    titulo: "Haz silencio",
    texto: "Pausas guiadas para rezar lo que vas entendiendo.",
  },
  {
    icon: Trophy,
    titulo: "Suma y profundiza",
    texto: "Puntos para ti y tu comunidad, y lecturas para seguir creciendo.",
  },
];

export default function RutaFormativa({ ruta: r }: { ruta: Ruta }) {
  const router = useRouter();
  const estaciones = r.lessons;
  const ruta = useMemo(() => estaciones.filter(abierta), [estaciones]);
  const eje = ejeDe(r.axis);
  const [mine, setMine] = useState<Record<string, LessonMine | null>>({});
  const [logged, setLogged] = useState(false);
  const [auth, setAuth] = useState(false);

  const load = useCallback(() => {
    setLogged(hasSession());
    Promise.all(
      ruta.map((f) => getLessonMine(f.slug).then((m) => [f.slug, m] as const)),
    ).then((rows) => setMine(Object.fromEntries(rows)));
  }, [ruta]);
  useEffect(load, [load]);

  const hechas = ruta.filter((f) => mine[f.slug]?.done).length;
  const siguiente = ruta.find((f) => !mine[f.slug]?.done) ?? ruta[0];
  const puntosTotal = ruta.reduce((s, f) => s + puntosDe(f), 0);
  const puntosHechos = ruta
    .filter((f) => mine[f.slug]?.done)
    .reduce((s, f) => s + puntosDe(f), 0);
  const pct = ruta.length ? hechas / ruta.length : 0;
  const R = 34;
  const C = 2 * Math.PI * R;

  return (
    <div className="bg-[#070d1d] pb-20 text-white">
      <FiestaStyles />

      {/* Portada */}
      <section className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_50%_0%,#1d4e8a_0%,#0f2547_50%,#070d1d_100%)] px-4 pb-16 pt-28 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.4px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_360px]">
          <div>
            <nav aria-label="Ruta" className="text-sm text-white/60">
              <Link href="/formacion" className="hover:text-white">
                Formación
              </Link>{" "}
              <ChevronRight className="inline h-3.5 w-3.5" aria-hidden="true" />{" "}
              <Link href={HUB_HREF} className="hover:text-white">
                Interactivas
              </Link>{" "}
              <ChevronRight className="inline h-3.5 w-3.5" aria-hidden="true" />{" "}
              {r.name}
            </nav>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-[#ffd36e]"
            >
              {eje.emoji} {eje.nombre} · {r.name}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-2 font-display text-5xl font-semibold leading-[1.05] sm:text-7xl"
            >
              {r.motto || r.name}
            </motion.h1>
            {r.subtitle && (
              <p className="mt-2 font-display text-2xl italic text-[#ffd36e]">
                {r.subtitle}
              </p>
            )}
            {r.description && (
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                {r.description}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-white/10 px-3 py-1.5">
                🗺️ {estaciones.length}{" "}
                {estaciones.length === 1 ? "estación" : "estaciones"} ·{" "}
                {ruta.length} {ruta.length === 1 ? "abierta" : "abiertas"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" /> 15–20 min cada
                una
              </span>
              <span className="rounded-full bg-[#ffd36e]/20 px-3 py-1.5 font-semibold text-[#ffd36e]">
                +{puntosTotal} puntos
              </span>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {siguiente && (
                <FiestaButton
                  className="text-lg"
                  onClick={() => router.push(hrefFormacion(siguiente.slug))}
                >
                  {!logged || hechas === 0
                    ? "Empezar la ruta"
                    : hechas < ruta.length
                      ? "Seguir la ruta"
                      : "Volver a recorrerla"}{" "}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </FiestaButton>
              )}
              <FiestaButton
                tone="glass"
                onClick={() =>
                  document
                    .getElementById("estaciones")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Ver el camino
              </FiestaButton>
            </div>
          </div>

          {/* Las imágenes de las estaciones abiertas, como estampas */}
          <div
            className="relative mx-auto h-72 w-72 sm:h-80 sm:w-80"
            aria-hidden="true"
          >
            {ruta.slice(0, 2).map((f, i) => {
              const arte = arteDe(f.slug);
              if (!arte) return null;
              return (
                <motion.div
                  key={f.slug}
                  initial={{
                    opacity: 0,
                    rotate: i ? 14 : -14,
                    x: i ? 20 : -20,
                  }}
                  animate={{ opacity: 1, rotate: i ? 8 : -8, x: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.15,
                    type: "spring",
                    stiffness: 90,
                    damping: 14,
                  }}
                  className={`absolute drop-shadow-[0_25px_40px_rgba(0,0,0,0.6)] ${
                    ruta.length === 1
                      ? "left-1/2 top-4 w-48 -translate-x-1/2"
                      : i
                        ? "fiesta-float bottom-0 right-0 w-40 sm:w-44"
                        : "left-0 top-4 w-44 sm:w-48"
                  }`}
                >
                  <ArteFormacion arte={arte} glow={i === 1} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Avance: solo con sesión se sabe qué completó cada uno */}
      <section className="mx-auto -mt-8 max-w-5xl px-4">
        {logged ? (
          <div className="relative flex flex-col items-center gap-5 rounded-3xl bg-white p-6 text-[#0f2547] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:flex-row">
            <div className="relative grid h-24 w-24 shrink-0 place-items-center">
              <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r={R}
                  fill="none"
                  stroke="#e5ecf7"
                  strokeWidth="7"
                />
                <motion.circle
                  cx="40"
                  cy="40"
                  r={R}
                  fill="none"
                  stroke="#2fa36b"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  initial={{ strokeDashoffset: C }}
                  animate={{ strokeDashoffset: C * (1 - pct) }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </svg>
              <span className="font-display text-2xl font-bold">
                {hechas}/{ruta.length}
              </span>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <p className="font-display text-xl font-bold">
                {hechas === ruta.length
                  ? "¡Completaste las estaciones abiertas! 🎉"
                  : hechas === 0
                    ? "Tu ruta empieza hoy"
                    : `¡Vas muy bien! Llevas ${hechas} de ${ruta.length}`}
              </p>
              <p className="mt-1 text-[#0f2547]/75">
                {`Has sumado ${puntosHechos} de ${puntosTotal} puntos.${hechas < ruta.length && siguiente ? ` Te espera: ${siguiente.title}.` : " Muy pronto se abren las siguientes. Mientras, úsalas con tu comunidad."}`}
              </p>
            </div>
          </div>
        ) : (
          <div className="relative flex flex-col items-center gap-4 rounded-3xl bg-white p-6 text-center text-[#0f2547] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:flex-row sm:text-left">
            <span
              className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#ffd36e]/30 text-3xl"
              aria-hidden="true"
            >
              🏅
            </span>
            <div className="flex-1">
              <p className="font-display text-xl font-bold">
                Vívelas libremente… y si quieres, suma puntos
              </p>
              <p className="mt-1 text-[#0f2547]/75">
                No necesitas cuenta para hacer las formaciones. Si inicias
                sesión, guardamos cuáles completaste, retomas donde te quedaste
                y sumas puntos por cada una para ti y tu comunidad.
              </p>
            </div>
            <FiestaButton tone="blue" onClick={() => setAuth(true)}>
              Iniciar sesión
            </FiestaButton>
          </div>
        )}
      </section>

      {/* Estaciones */}
      <section
        id="estaciones"
        className="mx-auto max-w-5xl scroll-mt-24 px-4 pt-14"
      >
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffd36e]">
          El camino
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
          {r.subtitle || "Las estaciones de la ruta"}
        </h2>
        {r.stationWord === "Dogma" && (
          <p className="mt-2 max-w-2xl leading-relaxed text-white/75">
            Un dogma es una verdad que Dios ha revelado y que la Iglesia
            proclama de forma definitiva. Todos dicen algo de Jesús.
          </p>
        )}
        <ol className="relative mt-8 space-y-6 before:absolute before:bottom-6 before:left-[1.35rem] before:top-6 before:w-0.5 before:border-l-2 before:border-dashed before:border-[#ffd36e]/40 sm:before:left-[1.6rem]">
          {estaciones.map((f, i) => {
            if (!abierta(f))
              return (
                <motion.li
                  key={f.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45 }}
                  className="relative pl-14 sm:pl-16"
                >
                  <span className="absolute left-0 top-5 grid h-11 w-11 place-items-center rounded-full border-2 border-dashed border-[#ffd36e]/60 bg-[#070d1d] font-bold text-[#ffd36e] sm:h-13 sm:w-13">
                    {i + 1}
                  </span>
                  <div className="flex gap-4 rounded-3xl border-2 border-dashed border-white/15 bg-white/[0.03] p-5 sm:p-6">
                    <span
                      className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/[0.07] text-3xl"
                      aria-hidden="true"
                    >
                      {f.emoji || "✨"}
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
                        {r.stationWord} {i + 1}
                        {f.label ? ` · ${f.label}` : ""}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-white/90">
                        {f.title}
                      </h3>
                      {f.note && (
                        <p className="text-sm text-white/55">{f.note}</p>
                      )}
                      {f.hook && (
                        <p className="mt-3 text-white/75">❓ {f.hook}</p>
                      )}
                      <span className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/80">
                        🔒 Próximamente
                      </span>
                    </div>
                  </div>
                </motion.li>
              );
            const m = mine[f.slug];
            return (
              <motion.li
                key={f.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45 }}
                className="relative pl-14 sm:pl-16"
              >
                <span
                  className={`absolute left-0 top-5 grid h-11 w-11 place-items-center rounded-full font-bold ring-4 ring-[#070d1d] sm:h-13 sm:w-13 ${
                    m?.done
                      ? "bg-[#2fa36b] text-white"
                      : "bg-[#ffd36e] text-[#3b2600]"
                  }`}
                >
                  {m?.done ? (
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    i + 1
                  )}
                </span>
                <Link
                  href={hrefFormacion(f.slug)}
                  className="group grid overflow-hidden rounded-3xl bg-gradient-to-br from-[#16335f] to-[#0d1f3d] ring-1 ring-white/10 transition hover:ring-[#ffd36e]/60 sm:grid-cols-[200px_1fr]"
                >
                  <div className="relative grid place-items-center bg-[radial-gradient(circle_at_50%_40%,rgba(255,211,110,0.25),transparent_70%)] p-5">
                    <div className="w-32 transition duration-500 group-hover:-rotate-2 group-hover:scale-105 sm:w-36">
                      <ArteFormacion arte={arteDe(f.slug) ?? "icono"} />
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffd36e]">
                      {r.stationWord} {i + 1}
                      {f.label ? ` · ${f.label}` : ""}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                      {f.title}
                    </h3>
                    {f.keyword && (
                      <p className="font-display italic text-[#ffd36e]/90">
                        {f.keyword}
                      </p>
                    )}
                    {(f.note || f.feast) && (
                      <p className="text-sm text-white/55">
                        {[f.note, f.feast && `Fiesta: ${f.feast}`]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    {f.hook && (
                      <p className="mt-3 rounded-2xl bg-white/[0.07] p-3 font-medium leading-snug">
                        ❓ {f.hook}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {f.includes.map((x) => (
                        <span
                          key={x}
                          className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/85"
                        >
                          {x}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      {m?.done ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2fa36b]/25 px-3 py-1 text-sm font-semibold text-[#7fe0ae] ring-1 ring-[#2fa36b]">
                          <CheckCircle2
                            className="h-4 w-4"
                            aria-hidden="true"
                          />{" "}
                          Completada{m.total ? ` · ${m.score}/${m.total}` : ""}
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#ffd36e]/15 px-3 py-1 text-sm font-semibold text-[#ffd36e]">
                          +{puntosDe(f)} puntos
                        </span>
                      )}
                      <span className="inline-flex items-center gap-2 font-semibold text-white transition group-hover:translate-x-1">
                        {m?.done ? "Volver a vivirla" : "Vivirla"}{" "}
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </ol>
      </section>

      {/* Cita */}
      {r.axis === "mariano" && (
        <section className="mx-auto max-w-4xl px-4 pt-16 text-center">
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="font-display text-2xl italic leading-relaxed text-white/90 sm:text-4xl"
          >
            «María, por su parte, conservaba todas estas cosas, meditándolas en
            su corazón.»
          </motion.blockquote>
          <p className="mt-3 font-semibold text-[#ffd36e]">Lc 2,19</p>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Formarse es eso: no quedarse con la superficie, sino guardar y
            meditar. Como ella.
          </p>
        </section>
      )}

      {/* Por qué */}
      <section className="mx-auto max-w-5xl px-4 pt-16">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffd36e]">
          Vale la pena
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
          ¿Por qué formarte?
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {POR_QUE.map((p, i) => (
            <motion.div
              key={p.titulo}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10"
            >
              <span className="text-4xl" aria-hidden="true">
                {p.emoji}
              </span>
              <p className="mt-3 font-display text-xl font-semibold">
                {p.titulo}
              </p>
              <p className="mt-2 leading-relaxed text-white/80">{p.texto}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="mx-auto max-w-5xl px-4 pt-16">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffd36e]">
          Nada de clases aburridas
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
          Así se vive cada estación
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {PASOS.map((p, i) => (
            <div
              key={p.titulo}
              className="rounded-3xl bg-gradient-to-b from-[#16335f] to-[#0d1f3d] p-5 ring-1 ring-white/10"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#ffd36e] text-[#3b2600]">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold text-white/50">{i + 1}</p>
              <p className="font-semibold">{p.titulo}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/75">
                {p.texto}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Coordinadores */}
      <section className="mx-auto max-w-5xl px-4 pt-16">
        <div className="grid gap-6 overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_0%_0%,#ffd36e_0%,#f0a81f_60%,#c98612_100%)] p-6 text-[#3b2600] sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#3b2600] text-[#ffd36e]">
            <HeartHandshake className="h-8 w-8" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em]">
              ¿Coordinas una comunidad?
            </p>
            <p className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Llévala a tu próxima reunión
            </p>
            <p className="mt-2 max-w-2xl leading-relaxed">
              Cada formación tiene un <b>modo reunión</b>: letra grande para
              proyectar, preguntas para conversar en cada tema, votación a mano
              alzada en los juegos y pausas que puedes saltar. Después, que cada
              uno la repita en su celular para sumar puntos.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 font-semibold">
              <MonitorPlay className="h-5 w-5" aria-hidden="true" /> Entra a una
              estación y elige «Modo reunión (proyectar)».
            </p>
            <p className="mt-2 leading-relaxed">
              📄 ¿Sin proyector? Cada estación tiene su <b>guía para el asesor en PDF</b>: las preguntas con sus respuestas, dinámicas de
              grupo, silencios guiados y tarjetas para recortar.
            </p>
          </div>
        </div>
      </section>

      <AuthDialog
        open={auth}
        onClose={() => setAuth(false)}
        onDone={() => {
          setAuth(false);
          load();
        }}
        joinTitle={`Guarda tu ${r.name}`}
      />
    </div>
  );
}
