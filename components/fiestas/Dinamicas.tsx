"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Clock, Footprints, Heart, Lock, Sparkles, Users } from "lucide-react";
import type { DinamicaItem } from "@/lib/fiestas/server";
import { daysBetween } from "@/lib/fiestas/pieces";
import { DesertHorizon } from "./camino/CaminoBackdrop";
import dynamic from "next/dynamic";

// La Medalla se dibuja solo en el navegador (su brillo depende de la pantalla y no coincide con el servidor)
const Medal = dynamic(() => import("./Medal"), { ssr: false });

// Página /dinamicas: todas las dinámicas publicadas (novenas, caminos…), en curso arriba,
// luego las próximas y al final las ya vividas. Cada tipo tiene su propio color.

type Status = "live" | "soon" | "past";

const MEDAL_ALL = new Set(["rayos", "globo", "serpiente", "inscripcion", "maria", "m", "cruz", "corazones", "estrellas", "medalla"]);

const fmt = (d: string, withYear = false) =>
  new Intl.DateTimeFormat("es-EC", { day: "numeric", month: "short", ...(withYear ? { year: "numeric" } : {}), timeZone: "UTC" })
    .format(new Date(`${d}T12:00:00Z`))
    .replace(".", "");

function statusOf(f: DinamicaItem, today: string): Status {
  const start = f.startDate ?? f.feastDate;
  const end = f.endDate ?? f.feastDate;
  // Oculta: se anuncia como próxima mientras no termine; después, cerrada
  if (!f.published) return today > end ? "past" : "soon";
  if (today < start) return "soon";
  if (today > end) return "past";
  return "live";
}

/** Colores y arte de cada tipo de dinámica */
const THEME = {
  path: {
    bg: "linear-gradient(160deg, #562a5e 0%, #3d1d4f 45%, #22112e 100%)",
    glow: "#f5b83d",
    kind: "Camino",
    icon: Footprints,
  },
  medal: {
    bg: "radial-gradient(120% 90% at 70% 10%, #1d4e8a 0%, #0f2547 50%, #070d1d 100%)",
    glow: "#5b8dd6",
    kind: "Novena",
    icon: Sparkles,
  },
  navidad: {
    bg: "linear-gradient(160deg, #9b2335 0%, #5c1424 42%, #0f2547 100%)",
    glow: "#ffd36e",
    kind: "Novena de Navidad",
    icon: Sparkles,
  },
  layers: {
    bg: "linear-gradient(160deg, #1f6f6b 0%, #0f3f45 55%, #082429 100%)",
    glow: "#5fd4c4",
    kind: "Dinámica",
    icon: Sparkles,
  },
} as const;

export default function Dinamicas({ today, fiestas }: { today: string; fiestas: DinamicaItem[] }) {
  const withStatus = fiestas.map((f) => ({ f, status: statusOf(f, today) }));
  const live = withStatus.filter((x) => x.status === "live");
  const soon = withStatus.filter((x) => x.status === "soon").sort((a, b) => (a.f.startDate ?? "").localeCompare(b.f.startDate ?? ""));
  const past = withStatus.filter((x) => x.status === "past");

  return (
    <div className="bg-page pb-20 text-fg">
      {/* Cabecera */}
      <section className="relative overflow-hidden bg-[linear-gradient(160deg,#0f2547_0%,#1d4e8a_55%,#3d1d4f_100%)] px-4 pb-16 pt-32 text-center text-white sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.4px)", backgroundSize: "22px 22px" }}
        />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-semibold"
        >
          <Heart className="h-4 w-4 text-[#f5c867]" aria-hidden="true" /> Vive la fe con JMV Ecuador
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="relative font-display text-5xl font-semibold leading-tight sm:text-6xl"
        >
          Dinámicas
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative mx-auto mt-4 max-w-2xl text-lg text-white/85"
        >
          Novenas, caminos y retos para vivir cada tiempo del año desde el celular: un tema cada día, oración, preguntas, acciones
          vicentinas y puntos para ti y tu comunidad.
        </motion.p>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-12">
        {fiestas.length === 0 && (
          <div className="rounded-3xl border border-dashed border-line-strong bg-surface p-10 text-center">
            <p className="text-lg font-semibold">Muy pronto, una nueva dinámica</p>
            <p className="mt-1 text-fg-subtle">Vuelve en unos días: estamos preparando el próximo camino.</p>
          </div>
        )}

        {live.length > 0 && (
          <Group title="Ahora mismo" hint="Únete hoy: todavía estás a tiempo" dot="#2fa36b">
            <div className="grid gap-6">
              {live.map(({ f }, i) => (
                <Card key={f.slug} f={f} status="live" today={today} big i={i} />
              ))}
            </div>
          </Group>
        )}

        {soon.length > 0 && (
          <Group title="Próximamente" hint="Prepárate: estas dinámicas están por empezar" dot="#f5b83d">
            <div className={soon.length === 1 ? "grid gap-6" : "grid gap-6 md:grid-cols-2"}>
              {soon.map(({ f }, i) => (
                <Card key={f.slug} f={f} status="soon" today={today} big={soon.length === 1 && live.length === 0} i={i} />
              ))}
            </div>
          </Group>
        )}

        {past.length > 0 && (
          <Group title="Ya las vivimos" hint="Recuerda lo que caminamos juntos" dot="#94a3b8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {past.map(({ f }, i) => (
                <Card key={f.slug} f={f} status="past" today={today} i={i} />
              ))}
            </div>
          </Group>
        )}
      </div>
    </div>
  );
}

function Group({ title, hint, dot, children }: { title: string; hint: string; dot: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-5">
        <h2 className="flex items-center gap-3 font-display text-3xl font-semibold sm:text-4xl">
          <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: dot, boxShadow: `0 0 0 6px ${dot}33` }} aria-hidden="true" />
          {title}
        </h2>
        <p className="mt-1 text-fg-subtle">{hint}</p>
      </div>
      {children}
    </section>
  );
}

function Card({ f, status, today, big = false, i }: { f: DinamicaItem; status: Status; today: string; big?: boolean; i: number }) {
  const theme = isNavidad(f) ? THEME.navidad : (THEME[f.symbolKind] ?? THEME.layers);
  const start = f.startDate ?? f.feastDate;
  const end = f.endDate ?? f.feastDate;
  const dayNow = status === "live" ? Math.min(f.dayCount, daysBetween(start, today) + 1) : 0;
  const startsIn = daysBetween(today, start);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  const dates = start === end ? fmt(start, true) : `${fmt(start, !sameYear)} – ${fmt(end, true)}`;
  const kind = isNavidad(f) ? theme.kind : f.symbolKind === "medal" ? "Novena" : f.symbolKind === "path" ? `Camino de ${f.dayCount} días` : theme.kind;
  const href = `/fiestas/${f.slug}`;
  const recap = status === "past" && f.recapPublic && f.symbolKind === "medal" ? `${href}/recuerdo` : null;
  const hidden = !f.published;
  const closed = hidden && status === "past";

  const badge = hidden
    ? closed
      ? { text: "Cerrada", bg: "rgba(0,0,0,0.4)" }
      : { text: "Próximamente", bg: "#c98a12" }
    : status === "live"
      ? { text: `En curso · día ${dayNow} de ${f.dayCount}`, bg: "#2fa36b" }
      : status === "soon"
        ? { text: startsIn === 1 ? "Empieza mañana" : `Empieza en ${startsIn} días`, bg: "#c98a12" }
        : { text: "Ya la vivimos", bg: "rgba(255,255,255,0.18)" };

  const cta = hidden
    ? closed
      ? "Esta dinámica ya se cerró"
      : startsIn > 0
        ? `Se abre el ${fmt(start, true)}`
        : "Muy pronto podrás entrar"
    : status === "live" ? "Entrar ahora" : status === "soon" ? "Conocer y prepararme" : recap ? "Ver el recuerdo" : "Volver a vivirla";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (i % 3) * 0.06 }}
      whileHover={hidden ? undefined : { y: -4 }}
      className={`group relative overflow-hidden rounded-[2rem] text-white shadow-[0_6px_0_rgba(0,0,0,0.18),0_24px_50px_-24px_rgba(0,0,0,0.6)] ${closed ? "opacity-80 grayscale-[45%]" : ""}`}
      style={{ background: theme.bg }}
    >
      {/* Las ocultas no llevan enlace: todavía no se puede entrar (o ya se cerró) */}
      {!hidden && <Link href={recap ?? href} className="absolute inset-0 z-20" aria-label={`${cta}: ${f.title}`} />}
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl" style={{ background: `${theme.glow}55` }} />

      <div className={big ? "grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[1.3fr_0.7fr]" : "flex h-full flex-col p-6"}>
        <div className={big ? "" : "flex flex-1 flex-col"}>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-[0_2px_0_rgba(0,0,0,0.25)]" style={{ background: badge.bg }}>
              {status === "live" && <span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-white align-middle" aria-hidden="true" />}
              {badge.text}
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold">
              <theme.icon className="mr-1 inline h-3.5 w-3.5 -translate-y-px" aria-hidden="true" />
              {kind}
            </span>
          </div>

          {!big && <Art f={f} className="mx-auto mb-4 h-32 w-full" />}

          <h3 className={big ? "font-display text-3xl font-semibold leading-tight sm:text-4xl" : "font-display text-2xl font-semibold leading-tight"}>{f.title}</h3>
          {f.subtitle && <p className="mt-2 text-white/80">{f.subtitle}</p>}
          {big && f.intro && <p className="mt-3 line-clamp-3 max-w-xl text-white/70">{f.intro}</p>}

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-[#f5c867]" aria-hidden="true" /> {dates}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#f5c867]" aria-hidden="true" /> {f.dayCount} {f.dayCount === 1 ? "día" : "días"}
            </span>
            {f.participants > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#f5c867]" aria-hidden="true" /> {f.participants} {f.participants === 1 ? "joven" : "jóvenes"}
                {f.comunidades > 0 && ` · ${f.comunidades} ${f.comunidades === 1 ? "comunidad" : "comunidades"}`}
              </span>
            )}
          </div>

          {!big && <div className="flex-1" />}
          {hidden ? (
            <span className="mt-6 inline-flex min-h-12 w-fit items-center gap-2 rounded-2xl border border-dashed border-white/40 bg-black/20 px-5 font-semibold text-white/90">
              <Lock className="h-4 w-4" aria-hidden="true" /> {cta}
            </span>
          ) : (
            <span
              className={`mt-6 inline-flex min-h-12 w-fit items-center gap-2 rounded-2xl px-5 font-semibold shadow-[0_4px_0_rgba(0,0,0,0.3)] transition group-hover:gap-3 ${
                status === "past" ? "border border-white/30 bg-white/10" : "bg-gradient-to-b from-[#ffd36e] to-[#f0a81f] text-[#3b2600]"
              }`}
            >
              {cta} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          )}
        </div>

        {big && <Art f={f} big className="order-first mx-auto h-44 w-full max-w-sm sm:h-56 md:order-none md:h-64" />}
      </div>
    </motion.article>
  );
}

/** Las novenas de Navidad (navidad-2026, navidad-2027…) tienen su color y el pesebre completo */
const isNavidad = (f: DinamicaItem) => f.slug.startsWith("navidad");

/** El arte de cada dinámica: la Medalla, el desierto con la cruz o su imagen */
function Art({ f, className = "", big = false }: { f: DinamicaItem; className?: string; big?: boolean }) {
  if (f.symbolKind === "medal")
    return (
      // La Medalla se ajusta al ancho: se le da uno fijo según la tarjeta
      <div className={big ? "order-first mx-auto w-40 md:order-none md:w-52" : "mx-auto mb-4 w-24"}>
        <Medal earned={MEDAL_ALL} showFlip={false} />
      </div>
    );
  if (isNavidad(f))
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/fiestas/navidad/completo.svg" alt="El pesebre completo" className={`object-contain ${className}`} />
    );
  if (f.symbolKind === "path")
    return (
      <div className={`relative overflow-hidden rounded-[1.5rem] ${className}`}>
        {f.symbolImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={f.symbolImage} alt="" className="h-full w-full object-contain" />
        ) : (
          // El desierto con la cruz contra el sol de Pascua, apoyado abajo
          <div className="absolute inset-x-0 bottom-0 [&>svg]:h-[150px] sm:[&>svg]:h-[190px]">
            <DesertHorizon />
          </div>
        )}
      </div>
    );
  return f.symbolImage ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={f.symbolImage} alt="" className={`object-contain ${className}`} />
  ) : (
    <div className={`grid aspect-square place-items-center text-6xl ${className}`} aria-hidden="true">
      ✨
    </div>
  );
}
