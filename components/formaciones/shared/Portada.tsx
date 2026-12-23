"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  FileText,
  MonitorPlay,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { FiestaButton, FiestaStyles } from "@/components/fiestas/ui";
import { hasSession } from "@/lib/fiestas/api";
import { getLessonMine, type LessonMine } from "@/lib/formaciones/api";
import { HUB_HREF, hrefRuta, type Posicion } from "../catalogo";
import { EstacionActual, PosicionProvider, SiguienteEstacion } from "./NavRuta";
import Profundizar from "./Profundizar";
import type { Recurso } from "./tipos";

// Portada de una formación interactiva: qué se descubre, los dos modos (celular y reunión),
// «Sigue profundizando» y el flujo a pantalla completa (`flujo`).

export interface FlujoProps {
  open: boolean;
  group: boolean;
  onClose: () => void;
  onFinished?: () => void;
}

export default function Portada({
  slug,
  fecha,
  titulo,
  subtitulo,
  intro,
  arte,
  resumen,
  preguntas,
  recursos,
  flujo,
  posicion,
}: {
  slug: string;
  /** Dónde está en su ruta (del catálogo administrable) */
  posicion: Posicion | null;
  /** Línea sobre el título, p. ej. «8 de diciembre · Solemnidad…» */
  fecha: string;
  titulo: string;
  subtitulo: string;
  intro: string;
  arte: ReactNode;
  /** Insignia con lo que trae, p. ej. «3 preguntas, 4 juegos, 3 pausas» */
  resumen: string;
  preguntas: string[];
  recursos: Recurso[];
  flujo: (p: FlujoProps) => ReactNode;
}) {
  const [mode, setMode] = useState<"solo" | "grupo" | null>(null);
  const [mine, setMine] = useState<LessonMine | null>(null);
  const [logged, setLogged] = useState(false);
  const load = useCallback(() => {
    setLogged(hasSession());
    getLessonMine(slug).then(setMine);
  }, [slug]);
  useEffect(load, [load]);

  return (
    <PosicionProvider value={posicion}>
      <div className="bg-[#070d1d] pb-20 text-white">
        <FiestaStyles />
        <section className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_50%_0%,#1d4e8a_0%,#0f2547_50%,#070d1d_100%)] px-4 pb-14 pt-28 sm:pt-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.4px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_320px]">
            <div>
              <nav aria-label="Ruta" className="text-sm text-white/60">
                <Link href="/formacion" className="hover:text-white">
                  Formación
                </Link>{" "}
                <ChevronRight
                  className="inline h-3.5 w-3.5"
                  aria-hidden="true"
                />{" "}
                <Link href={HUB_HREF} className="hover:text-white">
                  Interactivas
                </Link>
                {posicion && (
                  <>
                    {" "}
                    <ChevronRight
                      className="inline h-3.5 w-3.5"
                      aria-hidden="true"
                    />{" "}
                    <Link
                      href={hrefRuta(posicion.ruta.slug)}
                      className="hover:text-white"
                    >
                      {posicion.ruta.name}
                    </Link>
                  </>
                )}
              </nav>
              <div className="mt-4">
                <EstacionActual />
              </div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-[#ffd36e]"
              >
                {fecha}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-6xl"
              >
                {titulo}
              </motion.h1>
              <p className="mt-2 font-display text-2xl italic text-[#ffd36e]">
                {subtitulo}
              </p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
                {intro}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                  <Clock className="h-4 w-4" aria-hidden="true" /> 15–20 min
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                  <Sparkles className="h-4 w-4" aria-hidden="true" /> {resumen}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd36e]/20 px-3 py-1.5 font-semibold text-[#ffd36e]">
                  +20 puntos
                </span>
              </div>
              {mine?.done && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2fa36b]/25 px-4 py-2 text-sm font-semibold ring-1 ring-[#2fa36b]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Ya la
                  completaste
                  {mine.total
                    ? ` · ${mine.score}/${mine.total} en «¿Fiel o herejía?»`
                    : ""}
                </p>
              )}
              {!logged && (
                <p className="mt-4 text-sm text-white/70">
                  Puedes vivirla sin cuenta. Inicia sesión para guardar tu
                  avance y sumar los puntos.
                </p>
              )}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <FiestaButton
                  onClick={() => setMode("solo")}
                  className="text-lg"
                >
                  <Smartphone className="h-5 w-5" aria-hidden="true" />{" "}
                  {mine?.done ? "Volver a vivirla" : "Empezar"}
                </FiestaButton>
                <a
                  href={`/formaciones/guias/${slug}.pdf`}
                  download
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-white px-5 font-semibold text-[#0f2547] shadow-[0_4px_0_#9fb3cf] transition hover:bg-[#f2f6fc] active:translate-y-[3px]"
                >
                  <Download className="h-5 w-5" aria-hidden="true" /> Descargar en PDF
                </a>
                <FiestaButton tone="glass" onClick={() => setMode("grupo")}>
                  <MonitorPlay className="h-5 w-5" aria-hidden="true" /> Modo
                  reunión (proyectar)
                </FiestaButton>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                delay: 0.15,
                type: "spring",
                stiffness: 120,
                damping: 14,
              }}
              className="fiesta-float mx-auto w-56 drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)] sm:w-72 md:w-full"
            >
              {arte}
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pt-12">
          <h2 className="font-display text-3xl font-semibold">
            Lo que vas a descubrir
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {preguntas.map((p, i) => (
              <div
                key={p}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-5"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ffd36e] font-bold text-[#3b2600]">
                  {i + 1}
                </span>
                <p className="mt-3 font-display text-xl font-semibold leading-snug">
                  {p}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10">
              <p className="flex items-center gap-2 font-semibold text-[#ffd36e]">
                <Smartphone className="h-5 w-5" aria-hidden="true" /> Sola o
                solo, en tu celular
              </p>
              <p className="mt-2 leading-relaxed text-white/80">
                A tu ritmo. Cada parte tiene algo que tocar y, entre tema y
                tema, una pausa de silencio para quedarte con lo importante. Con
                tu sesión iniciada, si sales retomas donde te quedaste y al
                terminar sumas tus puntos.
              </p>
            </div>
            <div className="rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10">
              <p className="flex items-center gap-2 font-semibold text-[#ffd36e]">
                <MonitorPlay className="h-5 w-5" aria-hidden="true" /> En la
                reunión de comunidad
              </p>
              <p className="mt-2 leading-relaxed text-white/80">
                Proyéctala o comparte pantalla. La letra es más grande, aparecen
                preguntas para conversar antes de cada respuesta, se vota a mano
                alzada en el juego y el coordinador puede saltar las pausas.
                Después, cada uno puede hacerla en su celular para sumar puntos.
              </p>
            </div>
            <div className="rounded-3xl bg-[#ffd36e]/10 p-6 ring-1 ring-[#ffd36e]/40">
              <p className="flex items-center gap-2 font-semibold text-[#ffd36e]">
                <FileText className="h-5 w-5" aria-hidden="true" /> Sin pantalla:
                guía impresa
              </p>
              <p className="mt-2 leading-relaxed text-white/80">
                Para el asesor: las mismas preguntas con sus respuestas,
                dinámicas de grupo en lugar de clics, silencios guiados y
                tarjetas para recortar.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`/formaciones/guias/${slug}.pdf`}
                  download
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#ffd36e] px-4 py-2 text-sm font-bold text-[#3b2600]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" /> PDF
                </a>
                <Link
                  href={`/formacion/${slug}/guia`}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/10"
                >
                  Verla e imprimirla
                </Link>
              </div>
            </div>
          </div>

          <Profundizar
            slug={slug}
            recursos={recursos}
            className="mt-10 sm:p-7"
          />

          <div className="mt-10">
            <SiguienteEstacion />
          </div>
        </section>

        {flujo({
          open: mode !== null,
          group: mode === "grupo",
          onClose: () => {
            setMode(null);
            load();
          },
          onFinished: load,
        })}
      </div>
    </PosicionProvider>
  );
}
