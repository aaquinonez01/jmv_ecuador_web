"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  Footprints,
  HandHeart,
  Heart,
  Loader2,
  Lock,
  Map,
  NotebookPen,
  Share2,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";
import {
  errorMessage,
  getDay,
  getFiesta,
  getMe,
  getResult,
  markPrayer,
  markPurpose,
  removeMyDayPhoto,
  sendAnswers,
  statusOf,
  uploadMyDayPhoto,
} from "@/lib/fiestas/api";
import { DAY_TYPE_LABEL, isBigDay, progressOf, stageOf } from "@/lib/fiestas/camino";
import { makeCaminoCard } from "@/lib/fiestas/camino-card";
import { longDate } from "@/lib/fiestas/pieces";
import { shareCard } from "@/lib/fiestas/share-card";
import type { Answer, DayResult, FiestaDayContent, FiestaMe, FiestaPublic } from "@/lib/fiestas/types";
import { cn } from "@/lib/utils";
import AuthDialog from "../AuthDialog";
import { AdminBanner } from "../DayExperience";
import RichText from "../RichText";
import { Confetti, FiestaButton, FiestaStyles, Glass, Sheet } from "../ui";
import CaminoBackdrop from "./CaminoBackdrop";
import CaminoStory from "./CaminoStory";
import StageScene from "./StageScene";
import { CaminoQuiz, CaminoReview } from "./CaminoQuiz";
import Gesto from "./Gestos";
import Escena from "@/components/calendario/vivo/Escena";
import { parseCharla } from "@/lib/calendario-vivo";
import { esGesto, parseSellos, type Sello } from "@/lib/fiestas/gestos";

type Load =
  | { kind: "loading" }
  | { kind: "ready"; fiesta: FiestaPublic; day: FiestaDayContent }
  | { kind: "closed"; fiesta: FiestaPublic | null; message: string };

export default function CaminoDay({ slug, dayNumber }: { slug: string; dayNumber: number }) {
  const [state, setState] = useState<Load>({ kind: "loading" });
  const [me, setMe] = useState<FiestaMe | null>(null);
  const [result, setResult] = useState<DayResult | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [auth, setAuth] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [burst, setBurst] = useState(0);
  const [toast, setToast] = useState("");
  const [sharing, setSharing] = useState(false);

  const load = useCallback(async () => {
    const [fiesta, m] = await Promise.all([getFiesta(slug).catch(() => null), getMe(slug)]);
    setMe(m);
    try {
      const day = await getDay(slug, dayNumber, Boolean(m?.user.isAdmin));
      if (!fiesta) throw new Error();
      setState({ kind: "ready", fiesta, day });
    } catch (e) {
      const s = statusOf(e);
      setState({
        kind: "closed",
        fiesta,
        message: s === 403 ? errorMessage(e) : s === 404 ? "Este día no existe." : "No pudimos cargar el día. Revisa tu internet.",
      });
      return;
    }
    setResult(await getResult(slug, dayNumber));
  }, [slug, dayNumber]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3800);
    return () => clearTimeout(t);
  }, [toast]);

  const refreshMe = async () => setMe(await getMe(slug));

  const isAdmin = Boolean(me?.user.isAdmin);
  const fiesta = state.kind === "ready" ? state.fiesta : null;
  const progress = useMemo(() => (fiesta ? progressOf(fiesta, me, isAdmin) : null), [fiesta, me, isAdmin]);

  if (state.kind === "loading") {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl space-y-4 px-4 py-28">
          <div className="h-10 w-2/3 animate-pulse rounded-2xl bg-white/10" />
          <div className="h-64 animate-pulse rounded-3xl bg-white/10" />
        </div>
      </Shell>
    );
  }

  if (state.kind === "closed") {
    return (
      <Closed slug={slug} title={state.message} hint="Cada día del camino se abre a la medianoche (hora de Ecuador)." icon={/todav[ií]a no/i.test(state.message) ? "lock" : "clock"} />
    );
  }

  const { day } = state;
  const stage = stageOf(day.stage);
  const summary = state.fiesta.days.find((d) => d.dayNumber === dayNumber);
  const big = isBigDay(day.dayType);
  const answered = Boolean(result?.answered);
  const idx = state.fiesta.days.findIndex((d) => d.dayNumber === dayNumber);
  const prev = state.fiesta.days[idx - 1];
  const next = state.fiesta.days[idx + 1];

  // Camino en orden: si faltan días anteriores, primero hay que completarlos
  const why = summary && progress && me ? progress.why(summary) : null;
  if (why && !progress?.done.has(dayNumber)) {
    const target = progress?.current;
    return (
      <Closed
        slug={slug}
        title="Este día te espera más adelante"
        hint={why}
        icon="steps"
        action={
          target ? (
            <Link
              href={`/fiestas/${slug}/dia/${target.dayNumber}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-gradient-to-b from-[#ffd36e] to-[#f0a81f] px-6 font-semibold text-[#3b2600] shadow-[0_4px_0_#9a6504]"
            >
              Ir al {target.label.toLowerCase()} <ArrowRight className="h-5 w-5" />
            </Link>
          ) : undefined
        }
      />
    );
  }

  const starsDone = [answered, Boolean(result?.prayerDone), Boolean(result?.purposeDone)];
  const charla = parseCharla(day.dialogue);
  const sellos = parseSellos(day.pillars);

  const submit = async (answers: Answer[]) => {
    setSending(true);
    setError("");
    try {
      const r = await sendAnswers(slug, dayNumber, answers, day.questions.map((x) => x.id));
      setResult((old) => ({ ...old, ...r, answered: true }));
      setBurst((b) => b + 1);
      setCelebrate(true);
      await refreshMe();
    } catch (e) {
      if (statusOf(e) === 409) setResult(await getResult(slug, dayNumber));
      else if (statusOf(e) === 401) setAuth(true);
      else setError(errorMessage(e));
    } finally {
      setSending(false);
    }
  };

  const share = async () => {
    setSharing(true);
    try {
      const done = (progress?.done.size ?? 0) + (progress?.done.has(dayNumber) ? 0 : 1);
      const blob = await makeCaminoCard({
        fiestaTitle: state.fiesta.title,
        stage,
        headline: day.dayType === "meta" ? "¡Llegué a Jerusalén!" : `Completé el ${day.label.toLowerCase()}`,
        title: day.title,
        done,
        total: state.fiesta.days.length,
        treasures: state.fiesta.days
          .filter((d) => d.pieceIcon)
          .map((d) => ({ icon: d.pieceIcon!, got: Boolean(progress?.done.has(d.dayNumber)) || d.dayNumber === dayNumber })),
        url: `${window.location.host}/fiestas/${slug}`,
      });
      const res = await shareCard(blob, `jmv-camino-dia-${dayNumber}.png`);
      if (res === "downloaded") setToast("Imagen descargada: súbela a tu estado o historia ✨");
    } catch {
      setToast("No se pudo crear la imagen.");
    } finally {
      setSharing(false);
    }
  };

  return (
    <Shell stageFrom={stage.from}>
      <ReadingBar />
      <Confetti burst={burst} />
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-24 sm:pt-28">
        <Link
          href={`/fiestas/${slug}#mapa`}
          className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-sm font-semibold shadow-[0_3px_0_rgba(0,0,0,0.25)] transition hover:bg-white/15 active:translate-y-0.5"
        >
          <Map className="h-4 w-4" aria-hidden="true" /> Volver al mapa
        </Link>

        {isAdmin && <AdminBanner />}

        {/* Encabezado: la ilustración de la zona */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-6 overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_6px_0_rgba(0,0,0,0.25),0_24px_50px_-24px_rgba(0,0,0,0.7)]"
        >
          <StageScene stage={stage} className="block h-44 w-full sm:h-60" />
          {big && day.pieceIcon && (
            <span className="absolute right-4 top-4 grid h-16 w-16 place-items-center rounded-2xl bg-white/90 text-4xl shadow-[0_4px_0_rgba(0,0,0,0.3)]" aria-hidden="true">
              {day.pieceIcon}
            </span>
          )}
          <p className="absolute bottom-3 left-4 rounded-full px-3 py-1 text-xs font-semibold italic" style={{ background: "rgba(28,11,36,0.6)", color: "#fff3c4" }}>
            «{stage.motto}»
          </p>
        </motion.div>

        <header>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-[0_2px_0_rgba(0,0,0,0.3)]" style={{ background: stage.to, color: stage.ink }}>
              {stage.emoji} {stage.name}
            </span>
            <span className="rounded-full bg-[#f5b83d] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#3b2600] shadow-[0_2px_0_#9a6504]">
              {day.label}
            </span>
            {day.dayType && day.dayType !== "normal" && (
              <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider" style={{ background: "#0f2547", color: "#ffe7a3" }}>
                {DAY_TYPE_LABEL[day.dayType]}
              </span>
            )}
            {day.isToday && <span className="rounded-full bg-[#d3302f] px-2.5 py-0.5 text-xs font-bold uppercase text-white shadow-[0_2px_0_#8f1f1e]">Hoy</span>}
          </div>
          <p className="text-sm text-white/70 first-letter:uppercase">{longDate(day.date)}</p>
          <h1 className="mt-1 font-display text-4xl font-semibold leading-tight sm:text-5xl">{day.title}</h1>

          {/* Las 3 estrellas del día */}
          <div className="mt-5 grid grid-cols-3 gap-2 sm:max-w-md">
            {[
              ["Conocer", "#conocer"],
              ["Orar", "#orar"],
              ["Actuar", "#actuar"],
            ].map(([t, href], i) => (
              <a
                key={t}
                href={href}
                className={cn(
                  "flex flex-col items-center rounded-2xl border px-2 py-2.5 text-xs font-bold uppercase tracking-wider transition",
                  starsDone[i] ? "border-[#f5b83d]/70 bg-[#f5b83d]/20 text-[#ffe7a3]" : "border-white/15 bg-white/[0.06] text-white/60",
                )}
              >
                <Star className={cn("mb-1 h-6 w-6", starsDone[i] ? "fill-[#ffd36e] text-[#9a6504]" : "text-white/40")} />
                {t}
              </a>
            ))}
          </div>
          {big && day.pieceIcon && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-[#f5b83d]/50 bg-[#f5b83d]/10 px-4 py-2 text-sm text-[#ffe7a3]">
              <span className="text-2xl" aria-hidden="true">
                {day.pieceIcon}
              </span>
              {answered ? "Ganaste para tu mochila" : "Hoy ganas para tu mochila"}: <strong>{day.pieceName ?? summary?.pieceName}</strong>
            </p>
          )}
        </header>

        {/* Oración de cada día */}
        {day.dailyPrayers && (
          <details className="group mt-8 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.05] shadow-[0_4px_0_rgba(0,0,0,0.3)]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-3 font-semibold text-white [&::-webkit-details-marker]:hidden">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-[#f5c867]">
                <HandHeart className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex-1">
                Oración para empezar
                <span className="block text-xs font-normal text-white/55">La rezamos todos los días · toca para abrir</span>
              </span>
              <ArrowRight className="h-5 w-5 text-white/50 transition group-open:rotate-90" aria-hidden="true" />
            </summary>
            <div className="border-t border-white/10 px-5 py-5 text-[16px]">
              <RichText text={day.dailyPrayers} />
            </div>
          </details>
        )}

        {/* La historia de hoy: Vale y Mati en nubes */}
        {charla.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#f5c867]">
              <BookOpen className="h-4 w-4" aria-hidden="true" /> La historia de hoy · Vale y Mati caminan contigo
            </h2>
            <Escena lineas={charla} izquierda={dayNumber % 2 ? "vale" : "mati"} />
          </motion.section>
        )}

        {/* Los tres sellos: Escritura, Magisterio, Tradición */}
        {sellos.length > 0 && <Sellos sellos={sellos} />}

        {/* El gesto del día */}
        {esGesto(day.gesture) && (
          <section className="mt-8" aria-label="Vívelo">
            <Gesto id={day.gesture} />
          </section>
        )}

        {/* El camino de hoy (con charla: el texto completo queda en «Saber más») */}
        {day.theme &&
          (charla.length > 0 ? (
            <details className="group mt-8 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.05] shadow-[0_4px_0_rgba(0,0,0,0.3)]">
              <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-3 font-semibold text-white [&::-webkit-details-marker]:hidden">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-[#f5c867]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  📖 Saber más
                  <span className="block text-xs font-normal text-white/55">{day.dayType === "viacrucis" ? "El Vía Crucis completo" : "La historia completa, las lecturas y el dato del día"}</span>
                </span>
                <ArrowRight className="h-5 w-5 text-white/50 transition group-open:rotate-90" aria-hidden="true" />
              </summary>
              <div className="border-t border-white/10 px-3 py-5 sm:px-5">
                <CaminoStory text={day.theme} stage={stage} source={day.source} signature={`${state.fiesta.title} · JMV Ecuador`} />
              </div>
            </details>
          ) : (
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#f5c867]">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> {day.dayType === "viacrucis" ? "Vía Crucis" : big ? "El Evangelio del oasis" : "El camino de hoy"}
              </h2>
              <CaminoStory text={day.theme} stage={stage} source={day.source} signature={`${state.fiesta.title} · JMV Ecuador`} />
            </motion.section>
          ))}

        {/* ⭐ Conocer */}
        {day.questions.length > 0 && (
          <section id="conocer" className="mt-10 scroll-mt-24">
            <StarTitle n={1} done={answered} title="Conocer" subtitle={answered ? "Tus respuestas" : "Responde el reto de hoy"} />
            {!me && !answered ? (
              <NeedAccount onClick={() => setAuth(true)} />
            ) : answered && result?.questions ? (
              <div className="space-y-4">
                <Glass className="flex items-center gap-4 p-5">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#f5b83d] text-2xl font-bold text-[#3b2600] shadow-[0_4px_0_#9a6504]">
                    {result.correct}/{result.total}
                  </span>
                  <div>
                    <p className="text-lg font-semibold">{result.correct === result.total ? "¡Perfecto! 🎉" : result.correct ? "¡Bien hecho!" : "¡Gracias por participar!"}</p>
                    <p className="text-sm text-white/70">
                      Ganaste <strong className="text-[#f5c867]">{result.points} puntos</strong>
                      {result.onTime ? " (incluye el bono por responder a tiempo)" : ""}.
                    </p>
                  </div>
                </Glass>
                <CaminoReview result={result} />
              </div>
            ) : (
              <CaminoQuiz questions={day.questions} isToday={day.isToday} big={big} sending={sending} error={error} onSubmit={submit} />
            )}
          </section>
        )}

        {/* ⭐ Orar */}
        {day.prayer && (
          <section id="orar" className="mt-10 scroll-mt-24">
            <StarTitle n={2} done={Boolean(result?.prayerDone)} title="Orar" subtitle="Reza despacio y escucha a Dios" />
            <PrayerCard
              slug={slug}
              dayNumber={dayNumber}
              prayer={day.prayer}
              prompt={day.journalPrompt ?? null}
              result={result}
              loggedIn={Boolean(me)}
              onNeedAuth={() => setAuth(true)}
              onDone={(r) => {
                setResult((old) => ({ ...(old ?? { answered: false, purposeDone: false }), prayerDone: true, journal: r.journal }));
                if (r.points) {
                  setToast(`+${r.points} puntos · ¡Estrella de orar! 🙏`);
                  setBurst((b) => b + 1);
                }
                void refreshMe();
              }}
              onError={setToast}
            />
          </section>
        )}

        {/* ⭐ Actuar */}
        {day.purpose && (
          <section id="actuar" className="mt-10 scroll-mt-24">
            <StarTitle n={3} done={Boolean(result?.purposeDone)} title="Actuar" subtitle="Tu propósito vicentino de hoy" />
            <PurposeCard
              slug={slug}
              dayNumber={dayNumber}
              purpose={day.purpose}
              done={Boolean(result?.purposeDone)}
              loggedIn={Boolean(me)}
              onNeedAuth={() => setAuth(true)}
              onDone={(points) => {
                setResult((old) => ({ ...(old ?? { answered: false }), purposeDone: true }));
                if (points) {
                  setToast(`+${points} puntos · ¡Gracias por servir! ❤️`);
                  setBurst((b) => b + 1);
                }
                void refreshMe();
              }}
              onError={setToast}
            />
          </section>
        )}

        {/* Reto con foto (oasis y meta) */}
        {day.photoDay && (
          <section className="mt-10">
            <PhotoChallenge
              slug={slug}
              dayNumber={dayNumber}
              challenge={day.photoChallenge ?? null}
              result={result}
              loggedIn={Boolean(me)}
              hasCommunity={Boolean(me?.comunidad)}
              onNeedAuth={() => setAuth(true)}
              onChanged={(photo, points) => {
                setResult((old) => ({ ...(old ?? { answered: false, purposeDone: false }), myPhoto: photo, photoDone: old?.photoDone || Boolean(photo) }));
                if (points) {
                  setToast(`+${points} puntos por tu foto 📸`);
                  setBurst((b) => b + 1);
                }
                void refreshMe();
              }}
              onError={setToast}
            />
          </section>
        )}

        {/* Lo que viene */}
        {day.teaser && (
          <section className="mt-10">
            <div className="relative overflow-hidden rounded-3xl border border-dashed border-white/30 bg-white/[0.04] p-6">
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#f5c867]">
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Lo que viene
              </p>
              <p className="font-display text-xl italic leading-relaxed">{day.teaser}</p>
            </div>
          </section>
        )}

        {answered && (
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <FiestaButton tone="glass" onClick={share} disabled={sharing}>
              {sharing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Share2 className="h-5 w-5" />}
              Compartir en mi estado
            </FiestaButton>
            {next && (
              <Link
                href={`/fiestas/${slug}#mapa`}
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 font-semibold shadow-[0_3px_0_rgba(0,0,0,0.25)]"
              >
                <Map className="h-5 w-5" /> Ver el mapa
              </Link>
            )}
          </div>
        )}

        {/* Días vecinos */}
        <nav className="mt-12 grid grid-cols-2 gap-3" aria-label="Otros días">
          {prev ? <DayLink slug={slug} d={prev} dir="prev" why={progress?.why(prev) ?? null} /> : <span />}
          {next ? <DayLink slug={slug} d={next} dir="next" why={progress?.why(next) ?? null} /> : <span />}
        </nav>
      </div>

      {/* Celebración: nivel completado */}
      <Sheet
        open={celebrate}
        onClose={() => {
          // Al cerrar, baja a la siguiente estrella que falta (orar o actuar)
          setCelebrate(false);
          const target = !result?.prayerDone ? "orar" : !result?.purposeDone ? "actuar" : null;
          if (target) setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
        }}
        title={day.dayType === "meta" ? "¡Llegaste a Jerusalén!" : "¡Nivel completado!"}>
        <div className="text-center">
          <p className="text-6xl" aria-hidden="true">
            {big && day.pieceIcon ? day.pieceIcon : stage.emoji}
          </p>
          <div className="mt-3 flex justify-center gap-1">
            {starsDone.map((on, i) => (
              <Star key={i} className={cn("h-9 w-9", i === 1 && "-translate-y-2", on ? "fill-[#ffd36e] text-[#9a6504]" : "text-white/30")} />
            ))}
          </div>
          {big && day.pieceIcon && (
            <>
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-[#f5c867]">Para tu mochila</p>
              <p className="font-display text-3xl font-semibold">{day.pieceName ?? summary?.pieceName}</p>
            </>
          )}
          <p className="mt-3 text-white/75">
            {result?.correct}/{result?.total} correctas · <strong className="text-[#f5c867]">+{result?.points} puntos</strong>
          </p>
          {(!result?.prayerDone || !result?.purposeDone) && (
            <p className="mt-2 text-sm text-white/65">Te faltan estrellas: {!result?.prayerDone && "🙏 orar"} {!result?.purposeDone && "❤️ actuar"}</p>
          )}
          <div className="mt-6 grid gap-3">
            <FiestaButton tone="gold" onClick={share} disabled={sharing}>
              {sharing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Share2 className="h-5 w-5" />}
              Compartir en mi estado
            </FiestaButton>
            <FiestaButton
              tone="glass"
              onClick={() => {
                setCelebrate(false);
                document.getElementById(result?.prayerDone ? "actuar" : "orar")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Seguir con las estrellas
            </FiestaButton>
          </div>
        </div>
      </Sheet>

      <AuthDialog
        open={auth}
        joinTitle="Únete al camino"
        onClose={() => setAuth(false)}
        onDone={() => {
          setAuth(false);
          load();
        }}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed inset-x-4 bottom-6 z-[96] mx-auto max-w-md rounded-2xl bg-white px-5 py-4 text-center font-semibold text-[#0f2547] shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </Shell>
  );
}

// ── Partes ──────────────────────────────────────────────────────────────

const SELLO = {
  escritura: { emoji: "📜", titulo: "Escritura", color: "#f5c867" },
  magisterio: { emoji: "⛪", titulo: "Magisterio", color: "#9cc3ff" },
  tradicion: { emoji: "🕯️", titulo: "Tradición", color: "#ffb4a8" },
} as const;

/** Los tres pilares de la fe en los que se apoya el día */
function Sellos({ sellos }: { sellos: Sello[] }) {
  return (
    <section className="mt-6" aria-label="En qué se apoya lo de hoy">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-white/60">Lo que enseña la Iglesia, con tres sellos</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {sellos.map((s) => {
          const k = SELLO[s.tipo];
          return (
            <div key={s.tipo} className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 text-xl" style={{ borderColor: k.color }} aria-hidden="true">
                {k.emoji}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wider" style={{ color: k.color }}>
                  {k.titulo}
                </span>
                <span className="block text-sm leading-snug text-white/85">{s.texto}</span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Barra fina arriba: cuánto llevas leído del día */
function ReadingBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-[#f5b83d] via-[#ffe7a3] to-[#f5b83d]"
      style={{ scaleX }}
    />
  );
}

function StarTitle({ n, done, title, subtitle }: { n: number; done: boolean; title: string; subtitle: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span
        className={cn(
          "grid h-12 w-12 shrink-0 place-items-center rounded-2xl shadow-[0_4px_0_rgba(0,0,0,0.3)]",
          done ? "bg-[#f5b83d] text-[#3b2600]" : "bg-white/10 text-white/70",
        )}
        aria-hidden="true"
      >
        <Star className={cn("h-6 w-6", done && "fill-[#3b2600]")} />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5c867]">
          Estrella {n} · {title} {done && "✓"}
        </p>
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">{subtitle}</h2>
      </div>
    </div>
  );
}

function NeedAccount({ onClick }: { onClick: () => void }) {
  return (
    <Glass className="p-6 text-center">
      <p className="text-lg font-semibold">Crea tu cuenta para ganar tus estrellas</p>
      <p className="mt-1 text-white/70">Solo tu nombre, tu comunidad, tu correo y una contraseña.</p>
      <FiestaButton tone="gold" className="mt-5" onClick={onClick}>
        Crear cuenta o entrar <ArrowRight className="h-5 w-5" />
      </FiestaButton>
    </Glass>
  );
}

function PrayerCard({
  slug,
  dayNumber,
  prayer,
  prompt,
  result,
  loggedIn,
  onNeedAuth,
  onDone,
  onError,
}: {
  slug: string;
  dayNumber: number;
  prayer: string;
  prompt: string | null;
  result: DayResult | null;
  loggedIn: boolean;
  onNeedAuth: () => void;
  onDone: (r: { points: number; journal: string | null }) => void;
  onError: (m: string) => void;
}) {
  const [journal, setJournal] = useState(result?.journal ?? "");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const done = Boolean(result?.prayerDone);
  useEffect(() => setJournal(result?.journal ?? ""), [result?.journal]);

  const save = async () => {
    if (!loggedIn) return onNeedAuth();
    setBusy(true);
    try {
      const r = await markPrayer(slug, dayNumber, journal.trim() || null);
      onDone(r);
      setSaved(true);
    } catch (e) {
      onError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border p-6 sm:p-8",
        done ? "border-[#f5b83d]/60 bg-[#f5b83d]/10" : "border-[#f5b83d]/50 bg-gradient-to-br from-[#f5b83d]/20 via-[#f5b83d]/5 to-transparent",
      )}
    >
      <p className="whitespace-pre-line font-display text-xl italic leading-relaxed text-white">{prayer}</p>
      {prompt && (
        <div className="mt-6 rounded-2xl border border-white/15 bg-black/20 p-4">
          <label htmlFor={`diario-${dayNumber}`} className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#ffe7a3]">
            <NotebookPen className="h-4 w-4" aria-hidden="true" /> Mi diario del desierto
          </label>
          <p className="mb-3 text-[15px] text-white/85">{prompt}</p>
          <textarea
            id={`diario-${dayNumber}`}
            value={journal}
            onChange={(e) => {
              setJournal(e.target.value);
              setSaved(false);
            }}
            maxLength={4000}
            rows={4}
            placeholder="Escribe aquí lo que te dice el corazón… (solo tú lo puedes leer)"
            className="w-full rounded-xl border border-white/20 bg-white/[0.08] p-3 text-[16px] text-white placeholder:text-white/45 focus:border-[#f5b83d] focus:outline-none"
          />
          <p className="mt-1 text-xs text-white/50">🔒 Es privado: nadie más lo ve, ni el equipo nacional.</p>
        </div>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {!done ? (
          <FiestaButton tone="gold" onClick={save} disabled={busy}>
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <HandHeart className="h-5 w-5" />}
            Recé 🙏
          </FiestaButton>
        ) : (
          <>
            <p className="inline-flex items-center gap-2 font-semibold text-[#7be3ad]">
              <CheckCircle2 className="h-5 w-5" /> Rezaste hoy
            </p>
            {prompt && journal.trim() !== (result?.journal ?? "") && (
              <FiestaButton tone="glass" className="min-h-10 text-sm" onClick={save} disabled={busy}>
                {busy && <Loader2 className="h-4 w-4 animate-spin" />} Guardar mi diario
              </FiestaButton>
            )}
            {saved && <span className="text-sm text-white/60">Guardado ✓</span>}
          </>
        )}
      </div>
    </div>
  );
}

function PurposeCard({
  slug,
  dayNumber,
  purpose,
  done,
  loggedIn,
  onNeedAuth,
  onDone,
  onError,
}: {
  slug: string;
  dayNumber: number;
  purpose: string;
  done: boolean;
  loggedIn: boolean;
  onNeedAuth: () => void;
  onDone: (points: number) => void;
  onError: (m: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const mark = async () => {
    if (!loggedIn) return onNeedAuth();
    setBusy(true);
    try {
      const r = await markPurpose(slug, dayNumber);
      onDone(r.points);
    } catch (e) {
      onError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div
      className={cn(
        "rounded-3xl border p-6 sm:p-8",
        done ? "border-[#2fa36b]/60 bg-[#2fa36b]/15" : "border-white/15 bg-gradient-to-br from-[#d3302f]/20 to-transparent shadow-[0_18px_40px_-22px_rgba(211,48,47,0.6)]",
      )}
    >
      <p className="flex items-start gap-3 whitespace-pre-line text-lg leading-relaxed text-white">
        <Heart className="mt-1 h-5 w-5 shrink-0 text-[#ffb4b3]" aria-hidden="true" />
        {purpose}
      </p>
      <p className="mt-3 text-sm text-white/60">Hazlo hoy y vuelve a marcarlo. Dios ve en lo secreto.</p>
      <div className="mt-5">
        {done ? (
          <p className="inline-flex items-center gap-2 font-semibold text-[#7be3ad]">
            <CheckCircle2 className="h-5 w-5" /> ¡Lo cumpliste! Gracias por servir.
          </p>
        ) : (
          <FiestaButton tone="red" onClick={mark} disabled={busy}>
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Check className="h-5 w-5" />}
            Lo cumplí
          </FiestaButton>
        )}
      </div>
    </div>
  );
}

function PhotoChallenge({
  slug,
  dayNumber,
  challenge,
  result,
  loggedIn,
  hasCommunity,
  onNeedAuth,
  onChanged,
  onError,
}: {
  slug: string;
  dayNumber: number;
  challenge: string | null;
  result: DayResult | null;
  loggedIn: boolean;
  hasCommunity: boolean;
  onNeedAuth: () => void;
  onChanged: (photo: DayResult["myPhoto"], points: number) => void;
  onError: (m: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [caption, setCaption] = useState("");
  const photo = result?.myPhoto ?? null;

  const pick = async (file?: File) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) return onError("La foto pesa más de 10 MB. Elige otra.");
    setBusy(true);
    try {
      const r = await uploadMyDayPhoto(slug, dayNumber, file, caption);
      onChanged(r.photo, r.points);
      setCaption("");
    } catch (e) {
      onError(errorMessage(e));
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  const remove = async () => {
    if (!window.confirm("¿Quitar tu foto del mural?")) return;
    setBusy(true);
    try {
      await removeMyDayPhoto(slug, dayNumber);
      onChanged(null, 0);
    } catch (e) {
      onError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-3xl border border-[#5fc0d4]/50 bg-gradient-to-br from-[#5fc0d4]/20 to-transparent p-6 sm:p-8">
      <h2 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#f5c867]">
        <Camera className="h-4 w-4" aria-hidden="true" /> ¿Cómo estás viviendo la Cuaresma?
      </h2>
      <p className="text-lg leading-relaxed">
        {challenge ?? "Comparte una foto de cómo estás viviendo este tiempo: tu oración, tu comunidad, un servicio, tu familia…"}
      </p>
      <p className="mt-2 text-sm text-white/60">
        Las fotos se comparten los viernes de Vía Crucis y los domingos, y salen en el mural «¿Cómo estamos viviendo la Cuaresma?». Cuida a
        las personas: pide permiso antes de tomarles una foto.
      </p>
      <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
      {photo ? (
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.url} alt="Tu foto del reto" className="h-44 w-full rounded-2xl object-cover sm:w-44" />
          <div className="flex flex-col gap-2">
            <p className="inline-flex items-center gap-2 font-semibold text-[#7be3ad]">
              <CheckCircle2 className="h-5 w-5" /> ¡Tu foto ya está en el mural!
            </p>
            <div className="flex flex-wrap gap-2">
              <FiestaButton tone="glass" className="min-h-10 text-sm" onClick={() => input.current?.click()} disabled={busy}>
                Cambiar foto
              </FiestaButton>
              <FiestaButton tone="glass" className="min-h-10 text-sm" onClick={remove} disabled={busy}>
                <Trash2 className="h-4 w-4" /> Quitar
              </FiestaButton>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            maxLength={200}
            placeholder="Escribe una frase para tu foto (opcional)"
            className="w-full rounded-xl border border-white/20 bg-white/[0.08] p-3 text-[16px] text-white placeholder:text-white/45 focus:border-[#5fc0d4] focus:outline-none"
          />
          <FiestaButton
            tone="white"
            onClick={() => {
              if (!loggedIn) return onNeedAuth();
              if (!hasCommunity) return onError("Para subir tu foto, primero elige tu comunidad en tu perfil.");
              input.current?.click();
            }}
            disabled={busy}
          >
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Camera className="h-5 w-5" />}
            Subir mi foto
          </FiestaButton>
        </div>
      )}
    </div>
  );
}

function DayLink({ slug, d, dir, why }: { slug: string; d: FiestaPublic["days"][number]; dir: "prev" | "next"; why: string | null }) {
  const open = !why;
  const inner = (
    <span
      className={cn(
        "flex min-h-16 items-center gap-3 rounded-2xl border px-4 py-3",
        dir === "next" && "flex-row-reverse text-right",
        open
          ? "border-white/20 bg-white/[0.08] shadow-[0_4px_0_rgba(0,0,0,0.3)] transition hover:bg-white/15 active:translate-y-1 active:shadow-none"
          : "border-white/10 bg-white/[0.03] text-white/50",
      )}
    >
      {dir === "prev" ? <ArrowLeft className="h-5 w-5 shrink-0" /> : open ? <ArrowRight className="h-5 w-5 shrink-0" /> : <Lock className="h-5 w-5 shrink-0" />}
      <span className="min-w-0">
        <span className="block text-xs text-white/60">{d.label}</span>
        <span className="block truncate text-sm font-semibold">{open ? (d.title ?? "Vista previa") : why}</span>
      </span>
    </span>
  );
  return open ? <Link href={`/fiestas/${slug}/dia/${d.dayNumber}`}>{inner}</Link> : inner;
}

function Closed({ slug, title, hint, icon, action }: { slug: string; title: string; hint: string; icon: "lock" | "clock" | "steps"; action?: React.ReactNode }) {
  const Icon = icon === "lock" ? Lock : icon === "steps" ? Footprints : Sparkles;
  return (
    <Shell>
      <div className="mx-auto max-w-xl px-4 pb-24 pt-32 text-center">
        <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-3xl bg-white/10 text-[#f5c867]">
          <Icon className="h-8 w-8" />
        </span>
        <h1 className="font-display text-3xl font-semibold">{title}</h1>
        <p className="mt-3 text-white/70">{hint}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {action}
          <Link
            href={`/fiestas/${slug}#mapa`}
            className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 font-semibold shadow-[0_3px_0_rgba(0,0,0,0.25)]"
          >
            <Map className="h-4 w-4" /> Ver el mapa
          </Link>
        </div>
      </div>
    </Shell>
  );
}

function Shell({ children, stageFrom }: { children: React.ReactNode; stageFrom?: string }) {
  return (
    // Sin data-fiesta: el camino es morado (Cuaresma) también en modo claro
    <div className="relative isolate min-h-screen overflow-hidden bg-[#22112e] text-white">
      <FiestaStyles />
      <CaminoBackdrop glow={stageFrom} />
      {children}
    </div>
  );
}
