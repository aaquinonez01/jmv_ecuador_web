"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Camera, Check, Gift, Lock, LogOut, Users } from "lucide-react";
import { getComunidades, getFiesta, getMe, hasSession, logout, resetMine } from "@/lib/fiestas/api";
import { daysBetween } from "@/lib/fiestas/pieces";
import type { FiestaMe, FiestaPublic } from "@/lib/fiestas/types";
import { cn } from "@/lib/utils";
import AuthDialog from "../AuthDialog";
import CommunityPanel from "../CommunityPanel";
import { AdminBanner } from "../DayExperience";
import FiestaSymbol from "../FiestaSymbol";
import Mural from "../Mural";
import { FiestaButton, FiestaStyles } from "../ui";
import { Figura, GOLD_WRAP, RegaloCerrado, WRAPS } from "./Regalo";

// Novena de Navidad: «El calendario de Belén». Una noche en Belén con el pesebre que se
// va armando y un calendario de 10 regalos: cada día se abre uno y trae una figura.
// Poco texto: lo importante se ve.

type Day = FiestaPublic["days"][number];

/** Destellos/nieve que caen (posiciones fijas: igual en el servidor y el navegador) */
const FLAKES = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37) % 100,
  delay: (i * 0.7) % 9,
  dur: 9 + (i % 5) * 2,
  size: 2 + (i % 3),
}));

export default function NavidadHome({ initial }: { initial: FiestaPublic }) {
  const reduce = useReducedMotion();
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
    const t = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const isAdmin = Boolean(me?.user.isAdmin);
  const done = useMemo(() => new Set(me?.days.filter((d) => d.answered).map((d) => d.dayNumber)), [me]);
  const earned = useMemo(() => new Set(fiesta.days.filter((d) => done.has(d.dayNumber)).map((d) => d.piece)), [fiesta.days, done]);
  const total = fiesta.days.length;
  const toXmas = daysBetween(fiesta.today, fiesta.feastDate);
  const today = fiesta.days.find((d) => d.isToday && d.state === "open");
  const pending = fiesta.days.filter((d) => d.state === "open" && !done.has(d.dayNumber));
  const next = isAdmin ? (fiesta.days.find((d) => !done.has(d.dayNumber)) ?? fiesta.days.at(-1)) : (today && !done.has(today.dayNumber) ? today : pending[0]);
  const first = fiesta.days[0];

  return (
    <div className="relative isolate overflow-hidden bg-[#08122a] text-white">
      <FiestaStyles />
      {/* Cielo de Belén */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(80%_40%_at_50%_0%,#2b4f8f_0%,#12244a_45%,#08122a_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden">
        {FLAKES.map((f, i) => (
          <motion.span
            key={i}
            className="absolute top-0 rounded-full bg-white"
            style={{ left: `${f.x}%`, width: f.size, height: f.size, opacity: 0.7 }}
            animate={reduce ? undefined : { y: [0, 900], opacity: [0, 0.9, 0] }}
            transition={{ duration: f.dur, delay: f.delay, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      {/* ── Noche en Belén: título corto, cuenta regresiva y el pesebre ── */}
      <section className="mx-auto max-w-5xl px-4 pb-6 pt-24 text-center sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#ffd36e]/40 bg-[#ffd36e]/10 px-4 py-1.5 text-sm font-semibold text-[#ffe7a3]"
        >
          ⭐ Novena de Navidad · JMV Ecuador
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-4 font-display text-5xl font-semibold leading-[1.02] sm:text-7xl"
        >
          Arma tu <span className="text-[#ffd36e]">pesebre</span>
        </motion.h1>
        <p className="mt-3 text-lg text-white/80">Un regalo cada día, del 16 al 25 de diciembre.</p>

        <div className="relative mx-auto mt-6 grid max-w-3xl items-center gap-6 sm:grid-cols-[1fr_auto]">
          {/* El pesebre que se va armando */}
          <div className="relative mx-auto w-full max-w-[420px]">
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-[#ffd36e]/25 blur-3xl" />
            {/* El pesebre completo en transparencia: lo que vas a armar */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fiestas/navidad/completo.svg" alt="" aria-hidden="true" className="absolute inset-0 w-full opacity-[0.13] grayscale" />
            <FiestaSymbol fiesta={fiesta} earned={earned} className="relative" />
            <div className="relative -mt-2 flex justify-center gap-1.5" aria-label={`${earned.size} de ${total} figuras`}>
              {fiesta.days.map((d) => (
                <span key={d.dayNumber} className={cn("h-2.5 w-2.5 rounded-full", earned.has(d.piece) ? "bg-[#ffd36e]" : "bg-white/20")} />
              ))}
            </div>
            <p className="mt-2 text-sm text-white/75">
              {me ? (
                <>
                  Tienes <strong className="text-[#ffe7a3]">{earned.size}</strong> de {total} figuras
                </>
              ) : (
                "Cada día ganas una figura del pesebre"
              )}
            </p>
          </div>

          {/* Cuenta regresiva */}
          <div className="mx-auto flex flex-row items-center gap-3 sm:flex-col">
            <div className="grid h-28 w-28 place-items-center rounded-[2rem] border-2 border-[#ffd36e]/60 bg-[#ffd36e]/10 shadow-[0_0_40px_-8px_rgba(255,211,110,0.6)]">
              <div>
                {toXmas === 1 ? (
                  <HastaMedianoche />
                ) : (
                  <>
                    <p className="font-display text-5xl font-bold leading-none text-[#ffe7a3]">{toXmas > 0 ? toXmas : "🎉"}</p>
                    {toXmas > 0 && <p className="text-xs font-semibold uppercase tracking-wider text-white/70">días</p>}
                  </>
                )}
              </div>
            </div>
            <p className="max-w-[9rem] text-sm font-semibold text-white/80">{toXmas === 1 ? "para la Noche de Belén ⭐" : toXmas > 0 ? "para Navidad" : toXmas === 0 ? "¡Hoy es Navidad!" : "¡Feliz Navidad!"}</p>
          </div>
        </div>

        {/* Acción principal */}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {!ready ? (
            <div className="h-14 w-64 animate-pulse rounded-2xl bg-white/10" />
          ) : me ? (
            next ? (
              <Link
                href={`/fiestas/${slug}/dia/${next.dayNumber}`}
                className="inline-flex min-h-14 items-center gap-2 rounded-2xl bg-gradient-to-b from-[#ff6b6b] to-[#c42828] px-7 text-lg font-semibold text-white shadow-[0_5px_0_#7f1d1d,0_14px_30px_rgba(211,48,47,0.45)] transition active:translate-y-1 active:shadow-[0_1px_0_#7f1d1d]"
              >
                <Gift className="h-6 w-6" aria-hidden="true" />
                {next === today ? (toXmas === 0 ? "Vivir la Noche de Belén ⭐" : "Abrir el regalo de hoy") : `Abrir el regalo del día ${next.dayNumber}`}
              </Link>
            ) : (
              <p className="rounded-2xl bg-white/10 px-5 py-3 text-white/85">
                {earned.size === total ? "¡Completaste tu pesebre! 🌟" : first && fiesta.today < first.date ? "El primer regalo se abre el 16 de diciembre" : "Vuelve mañana por tu próximo regalo"}
              </p>
            )
          ) : (
            <>
              <FiestaButton tone="red" className="min-h-14 px-7 text-lg" onClick={() => setAuth("registro")}>
                <Gift className="h-6 w-6" aria-hidden="true" /> Quiero participar
              </FiestaButton>
              <FiestaButton tone="glass" onClick={() => setAuth("entrar")}>
                Ya tengo cuenta
              </FiestaButton>
            </>
          )}
        </div>
        {me && (
          <p className="mt-4 text-sm text-white/70">
            Hola, {me.user.name} · <strong className="text-[#ffe7a3]">{me.totalPoints} puntos</strong>
          </p>
        )}

        {/* Cómo funciona: tres íconos */}
        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-2 sm:gap-4">
          {[
            ["📖", "Lee", "una historia corta"],
            ["🙏", "Reza", "con la Iglesia"],
            ["❤️", "Sirve", "como vicentino"],
          ].map(([icon, t, d]) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-white/[0.06] px-2 py-3">
              <p className="text-3xl" aria-hidden="true">
                {icon}
              </p>
              <p className="font-semibold">{t}</p>
              <p className="text-xs text-white/60">{d}</p>
            </div>
          ))}
        </div>
        {fiesta.intro && (
          <details className="group mx-auto mt-4 max-w-2xl text-left">
            <summary className="mx-auto w-fit cursor-pointer list-none rounded-full px-4 py-2 text-sm font-semibold text-[#ffe7a3] underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              Leer la invitación ✉️
            </summary>
            <p className="mt-2 whitespace-pre-line rounded-2xl bg-white/[0.06] p-4 text-white/80">{fiesta.intro}</p>
          </details>
        )}
      </section>

      {/* ── El calendario de Belén ── */}
      <section id="calendario" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-16 pt-6">
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ffd36e]">El calendario de Belén</p>
          <h2 className="font-display text-4xl font-semibold">Un regalo cada día</h2>
        </div>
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
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {fiesta.days.map((d, i) => (
            <GiftBox
              key={d.dayNumber}
              d={d}
              i={i}
              opened={done.has(d.dayNumber)}
              canEnter={d.state === "open" || isAdmin}
              big={i === fiesta.days.length - 1}
              slug={slug}
              onLocked={(m) => setToast(m)}
              reduce={Boolean(reduce)}
            />
          ))}
        </div>
      </section>

      {/* ── Comunidad y mural ── */}
      {me && (
        <section className="mx-auto max-w-5xl px-4 pb-14">
          <Title icon={Users} kicker="Juntos" title="Tu comunidad" />
          <CommunityPanel slug={slug} days={fiesta.days} onChanged={() => setRefresh((r) => r + 1)} showModes={false} />
        </section>
      )}
      <section className="mx-auto max-w-5xl px-4 pb-20">
        <Title icon={Camera} kicker="Así lo vivimos" title="La novena en las comunidades" />
        <Mural slug={slug} days={fiesta.days} onNeedAuth={() => setAuth("registro")} refreshKey={refresh} isAdmin={isAdmin}
          generic
          noDays
          emptyHint="El responsable de cada comunidad sube aquí las fotos de cómo están viviendo la novena: el pesebre, la oración, los villancicos y el servicio."
        />
        {me && (
          <div className="mt-8 text-center">
            <FiestaButton
              tone="glass"
              onClick={async () => {
                await logout();
                setMe(null);
              }}
            >
              <LogOut className="h-4 w-4" /> Salir
            </FiestaButton>
          </div>
        )}
      </section>

      <AuthDialog
        open={auth !== null}
        initialTab={auth ?? "registro"}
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

function Title({ icon: Icon, kicker, title }: { icon: typeof Users; kicker: string; title: string }) {
  return (
    <div className="mb-6 flex items-end gap-3">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#d3302f] text-white shadow-[0_4px_0_#7f1d1d]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ffd36e]">{kicker}</p>
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      </div>
    </div>
  );
}

const dateLabel = (iso: string) =>
  new Intl.DateTimeFormat("es-EC", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`)).replace(".", "");

/** Una caja de regalo del calendario: cerrada, la de hoy (se mueve) o abierta con su figura */
function GiftBox({
  d,
  i,
  opened,
  canEnter,
  big,
  slug,
  onLocked,
  reduce,
}: {
  d: Day;
  i: number;
  opened: boolean;
  canEnter: boolean;
  big: boolean;
  slug: string;
  onLocked: (m: string) => void;
  reduce: boolean;
}) {
  const wrap = big ? GOLD_WRAP : WRAPS[i % WRAPS.length];
  const isToday = d.isToday && d.state === "open" && !opened;
  const name = d.pieceName ?? d.label;
  const dayNo = Number(d.date.slice(8, 10));
  // «Día 2 · Escuchar» → «Escuchar»
  const eje = d.label.split("·")[1]?.trim();

  const face = opened ? (
    <Figura layer={d.layerImage} />
  ) : (
    <RegaloCerrado wrap={wrap} label={String(dayNo)} shake={isToday && !reduce} dim={!canEnter} star={big}>
      {!canEnter && (
        <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
      {isToday && <span aria-hidden="true" className="absolute -inset-1 animate-ping rounded-[1.6rem] border-4 border-[#ffe7a3]/60" />}
    </RegaloCerrado>
  );

  const caption = (
    <div className="mt-2 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-white/60">{big ? "Navidad · 25 dic" : `${dateLabel(d.date)}${eje ? ` · ${eje}` : ""}`}</p>
      <p className={cn("text-sm font-semibold leading-tight", opened ? "text-[#ffe7a3]" : "text-white/85")}>
        {opened ? name : isToday ? "¡Ábrelo hoy!" : canEnter ? "Listo para abrir" : "Aún no"}
      </p>
    </div>
  );

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (i % 5) * 0.05 }}
      whileHover={canEnter ? { y: -4 } : undefined}
      className="block"
    >
      {face}
      {caption}
    </motion.div>
  );

  if (!canEnter)
    return (
      <button
        type="button"
        className="text-left"
        onClick={() => onLocked(d.state === "soon" ? "Este regalo se está preparando 🎁" : `Este regalo se abre el ${dateLabel(d.date)} 🎁`)}
        aria-label={`${d.label}: se abre el ${dateLabel(d.date)}`}
      >
        {inner}
      </button>
    );
  return (
    <Link href={`/fiestas/${slug}/dia/${d.dayNumber}`} aria-label={`${d.label}: ${opened ? name : "abrir el regalo"}`}>
      {inner}
    </Link>
  );
}

/** El 24: horas, minutos y segundos hasta la medianoche de Ecuador (UTC−5, sin horario de verano) */
function HastaMedianoche() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now == null) return <p className="font-display text-3xl font-bold leading-none text-[#ffe7a3]">⏳</p>;
  const ec = new Date(now - 5 * 3600_000);
  const midnight = Date.UTC(ec.getUTCFullYear(), ec.getUTCMonth(), ec.getUTCDate() + 1, 5);
  const left = Math.max(0, Math.floor((midnight - now) / 1000));
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div>
      <p className="font-display text-[1.7rem] font-bold leading-none tabular-nums text-[#ffe7a3]">
        {pad(Math.floor(left / 3600))}:{pad(Math.floor((left % 3600) / 60))}:{pad(left % 60)}
      </p>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">horas · min · seg</p>
    </div>
  );
}
