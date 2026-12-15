"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Backpack, Camera, LogOut, Map, Trophy, Users } from "lucide-react";
import { getComunidades, getFiesta, getMe, hasSession, logout, resetMine } from "@/lib/fiestas/api";
import { progressOf, shortDateLong, stageOf } from "@/lib/fiestas/camino";
import { daysBetween } from "@/lib/fiestas/pieces";
import type { FiestaMe, FiestaPublic } from "@/lib/fiestas/types";
import { cn } from "@/lib/utils";
import AuthDialog from "../AuthDialog";
import CommunityPanel from "../CommunityPanel";
import { AdminBanner } from "../DayExperience";
import Mural from "../Mural";
import Ranking from "../Ranking";
import { FiestaButton, FiestaStyles, Glass } from "../ui";
import CaminoBackdrop, { DesertHorizon } from "./CaminoBackdrop";
import CaminoMap from "./CaminoMap";
import JesusInvita from "./JesusInvita";

function SectionTitle({ kicker, title, icon: Icon }: { kicker: string; title: string; icon: typeof Map }) {
  return (
    <div className="mb-6 flex items-end gap-3">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#f5b83d] text-[#3b2600] shadow-[0_4px_0_#9a6504]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5c867]">{kicker}</p>
        <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      </div>
    </div>
  );
}

const HOW = [
  ["📅", "Un día a la vez", "Cada día se abre en su fecha (medianoche de Ecuador). Para avanzar, completa los días anteriores: si llegas tarde, puedes ponerte al día."],
  ["⭐", "Tres estrellas", "📖 Conocer: responde el reto. 🙏 Orar: reza y escribe en tu diario. ❤️ Actuar: cumple el propósito vicentino."],
  ["🌴", "Domingos de oasis", "Cada domingo es especial: el Evangelio con calma, puntos dobles y un objeto para tu mochila."],
  ["📸", "Viernes y domingos: tu foto", "Los viernes de Vía Crucis y los domingos compartes una foto de cómo estás viviendo la Cuaresma."],
  ["🏛️", "La meta", "El Domingo de Ramos llegas a Jerusalén, con el corazón listo para la Semana Santa y la Pascua."],
] as const;

export default function CaminoHome({ initial }: { initial: FiestaPublic }) {
  const [fiesta, setFiesta] = useState(initial);
  const [me, setMe] = useState<FiestaMe | null>(null);
  const [ready, setReady] = useState(false);
  const [auth, setAuth] = useState<null | "registro" | "entrar">(null);
  const [refresh, setRefresh] = useState(0);
  const [toast, setToast] = useState("");

  const slug = fiesta.slug;
  const load = useCallback(async () => {
    const [f, m] = await Promise.all([getFiesta(slug).catch(() => null), getMe(slug)]);
    if (f) setFiesta(f);
    setMe(m);
    setReady(true);
  }, [slug]);

  useEffect(() => {
    load();
    if (!hasSession()) getComunidades().catch(() => undefined);
  }, [load]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const isAdmin = Boolean(me?.user.isAdmin);
  const progress = useMemo(() => progressOf(fiesta, me, isAdmin), [fiesta, me, isAdmin]);
  const total = fiesta.days.length;
  const doneCount = progress.done.size;
  const first = fiesta.days[0];
  const last = fiesta.days.at(-1);
  const startsIn = first ? daysBetween(fiesta.today, first.date) : 0;
  const toGoal = last ? daysBetween(fiesta.today, last.date) : 0;
  const todayDay = fiesta.days.find((d) => d.isToday);
  const behind = todayDay && progress.current && progress.current.dayNumber < todayDay.dayNumber ? todayDay.dayNumber - progress.current.dayNumber : 0;
  const treasures = fiesta.days.filter((d) => d.pieceIcon);
  const stage = stageOf((progress.current ?? todayDay ?? first)?.stage);

  const badge =
    startsIn > 0
      ? `Empezamos en ${startsIn} ${startsIn === 1 ? "día" : "días"}`
      : toGoal > 0
        ? `Faltan ${toGoal} ${toGoal === 1 ? "día" : "días"} para el Domingo de Ramos`
        : toGoal === 0
          ? "¡Hoy llegamos a Jerusalén!"
          : "Gracias por caminar con nosotros";

  return (
    // Sin data-fiesta: el camino es morado (Cuaresma) también en modo claro
    <div className="relative isolate overflow-hidden bg-[#22112e] text-white">
      <FiestaStyles />
      <CaminoBackdrop />

      {/* ── Portada: Jesús que invita y el camino ── */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pb-2 pt-24 sm:pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div className="pt-6 lg:order-2 lg:pt-0">
          <JesusInvita image={fiesta.symbol?.image} className="max-w-[210px] sm:max-w-[260px] lg:max-w-[340px]" />
        </div>
        <div className="text-center lg:order-1">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f5b83d]/40 bg-[#f5b83d]/10 px-4 py-1.5 text-sm font-semibold text-[#f5c867]"
        >
          {stage.emoji} {badge}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="font-display text-4xl font-semibold leading-[1.05] sm:text-6xl"
        >
          {fiesta.title}
        </motion.h1>
        {fiesta.subtitle && <p className="mt-4 text-lg text-white/80">{fiesta.subtitle}</p>}
        {fiesta.intro && <p className="mx-auto mt-4 max-w-2xl whitespace-pre-line text-white/70">{fiesta.intro}</p>}

        {/* Avance */}
        {me && (
          <Glass className="mx-auto mt-7 max-w-xl p-5 text-left">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-white/70">Hola, {me.user.name}</span>
              <span className="font-bold text-[#f5c867]">{me.totalPoints} puntos</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#f5b83d] to-[#ffe7a3]"
                initial={{ width: 0 }}
                animate={{ width: `${total ? (doneCount / total) * 100 : 0}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-white/80">
              Llevas <strong className="text-white">{doneCount}</strong> de {total} días del camino
              {behind > 0 && (
                <>
                  {" "}
                  · <span className="text-[#ffb4b3]">te faltan {behind} para alcanzar al grupo</span>
                </>
              )}
            </p>
          </Glass>
        )}

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {!ready ? (
            <div className="h-12 w-64 animate-pulse rounded-2xl bg-white/10" />
          ) : me ? (
            <>
              {progress.current ? (
                <Link
                  href={`/fiestas/${slug}/dia/${progress.current.dayNumber}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-gradient-to-b from-[#ffd36e] to-[#f0a81f] px-6 text-base font-semibold text-[#3b2600] shadow-[0_4px_0_#9a6504,0_10px_24px_rgba(240,168,31,0.35)] transition active:translate-y-[3px] active:shadow-[0_1px_0_#9a6504]"
                >
                  {doneCount === 0 ? "Empezar mi camino" : `Seguir: ${progress.current.label.toLowerCase()}`}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              ) : (
                <p className="rounded-2xl bg-white/10 px-5 py-3 text-white/85">
                  {doneCount === total && total > 0
                    ? "¡Completaste el camino! 🌴"
                    : first && startsIn > 0
                      ? `Empezamos el ${shortDateLong(first.date)}. ¡Te esperamos!`
                      : "Vuelve mañana: se abre un nuevo día del camino."}
                </p>
              )}
              <FiestaButton
                tone="glass"
                onClick={async () => {
                  await logout();
                  setMe(null);
                }}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" /> Salir
              </FiestaButton>
            </>
          ) : (
            <>
              <FiestaButton tone="gold" className="px-7 text-base" onClick={() => setAuth("registro")}>
                Quiero caminar <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </FiestaButton>
              <FiestaButton tone="glass" onClick={() => setAuth("entrar")}>
                Ya tengo cuenta
              </FiestaButton>
            </>
          )}
        </div>
        </div>
      </section>

      <DesertHorizon />

      {/* ── Cómo funciona ── */}
      <section className="mx-auto max-w-5xl px-4 pb-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {HOW.map(([icon, t, d], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Glass className="h-full p-4 text-left">
                <p className="text-2xl" aria-hidden="true">
                  {icon}
                </p>
                <p className="mt-1 font-semibold">{t}</p>
                <p className="mt-1 text-sm leading-snug text-white/70">{d}</p>
              </Glass>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Mochila del peregrino ── */}
      {treasures.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 pb-12">
          <SectionTitle kicker="Lo que vas ganando" title="Tu mochila del peregrino" icon={Backpack} />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {treasures.map((d) => {
              const got = progress.done.has(d.dayNumber);
              return (
                <div
                  key={d.dayNumber}
                  className={cn(
                    "flex flex-col items-center rounded-3xl border p-3 text-center",
                    got ? "border-[#f5b83d]/70 bg-[#f5b83d]/15 shadow-[0_4px_0_rgba(154,101,4,0.6)]" : "border-white/10 bg-white/[0.04]",
                  )}
                >
                  <span className={cn("text-4xl", !got && "opacity-30 grayscale")} aria-hidden="true">
                    {d.pieceIcon}
                  </span>
                  <span className={cn("mt-1 text-xs font-semibold leading-tight", got ? "text-[#ffe7a3]" : "text-white/50")}>
                    {got || isAdmin ? (d.pieceName ?? d.label) : d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Mapa ── */}
      <section id="mapa" className="mx-auto max-w-4xl scroll-mt-24 px-4 pb-20">
        <SectionTitle kicker="Paso a paso" title="El mapa del camino" icon={Map} />
        {isAdmin && (
          <AdminBanner>
            <FiestaButton
              tone="white"
              className="min-h-10 px-4 text-sm"
              onClick={async () => {
                if (!window.confirm("¿Borrar tus respuestas de prueba y empezar desde cero?")) return;
                await resetMine(slug).catch(() => undefined);
                load();
              }}
            >
              Reiniciar mi prueba
            </FiestaButton>
          </AdminBanner>
        )}
        <CaminoMap fiesta={fiesta} me={me} isAdmin={isAdmin} onBlocked={setToast} />
        <p className="mt-3 text-center text-xs text-white/55">
          ⭐ Conocer · ⭐ Orar · ⭐ Actuar — completa las tres en cada día
        </p>
      </section>

      {/* ── Comunidad ── */}
      {me && (
        <section id="comunidad" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20">
          <SectionTitle kicker="Juntos" title="Tu comunidad" icon={Users} />
          <CommunityPanel slug={slug} days={fiesta.days} onChanged={() => setRefresh((r) => r + 1)} showModes={false} />
        </section>
      )}

      {/* ── Ranking ── */}
      <section id="ranking" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-20">
        <SectionTitle kicker="Así vamos" title="Ranking" icon={Trophy} />
        <Ranking slug={slug} myComunidadId={me?.comunidad?.id} refreshKey={refresh} />
      </section>

      {/* ── Mural ── */}
      <section id="mural" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24">
        <SectionTitle kicker="Mural" title="¿Cómo estamos viviendo la Cuaresma?" icon={Camera} />
        <p className="-mt-3 mb-6 text-white/70">Las fotos de los jóvenes y de las comunidades, compartidas los viernes de Vía Crucis y los domingos.</p>
        <Mural slug={slug} days={fiesta.days} onNeedAuth={() => setAuth("registro")} refreshKey={refresh} isAdmin={isAdmin}
          generic
          noDays
          emptyHint="Los viernes de Vía Crucis y los domingos, cada joven puede compartir aquí cómo está viviendo la Cuaresma."
        />
      </section>

      <AuthDialog
        open={auth !== null}
        initialTab={auth ?? "registro"}
        joinTitle="Únete al camino"
        onClose={() => setAuth(null)}
        onDone={() => {
          setAuth(null);
          setRefresh((r) => r + 1);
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
    </div>
  );
}

