"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, EyeOff, X } from "lucide-react";
import Medal from "@/components/fiestas/Medal";
import { getFiesta, getKeepsakes, getMe, getPhotos, getSky, hasSession, type FiestaSky, type Keepsake } from "@/lib/fiestas/api";
import type { FiestaPhoto, FiestaPublic } from "@/lib/fiestas/types";
import { getOptimizedUrl } from "@/lib/helpers/cloudinary";
import { RECAP_MESSAGE, RECAP_PHRASES, RECAP_PREVIEW as PREVIEW, RECAP_SLUG as SLUG } from "@/lib/fiestas/recap";

// «Así vivió JMV Ecuador la Medalla Milagrosa»: el recuerdo de la novena y la fiesta en la
// portada. Los jóvenes con su medalla son las doce estrellas que giran alrededor de la
// Medalla; debajo pasa el mural de las comunidades.
//
const ALL = new Set(["rayos", "globo", "serpiente", "inscripcion", "maria", "m", "cruz", "corazones", "estrellas", "medalla"]);
const STARS = 12;
/** Radio y tamaño de las fotos de cada anillo, y cuánto se encoge la Medalla, con 1, 2 o 3 anillos */
const RING_LAYOUT = [
  { medal: 28, max: "40rem", rings: [{ r: 41, size: 18.5 }] },
  { medal: 37, max: "46rem", rings: [{ r: 31, size: 14 }, { r: 44.5, size: 12.5 }] },
  { medal: 39, max: "50rem", rings: [{ r: 26, size: 11.5 }, { r: 36.5, size: 10.5 }, { r: 46, size: 9.5 }] },
];

const gold = "#f5c867";
const soft = "rgba(255,255,255,0.74)";

/** Estrellas de fondo, en posiciones fijas (mismas en servidor y navegador) */
const SKY = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  s: 1 + ((i * 7) % 3),
  d: 2.4 + ((i * 13) % 30) / 10,
  t: ((i * 17) % 40) / 10,
}));

/** Cuenta desde cero cuando el número entra en pantalla */
function Count({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <div ref={ref} className="min-w-0 px-2 text-center">
      <p className="font-display text-4xl font-semibold tabular-nums sm:text-5xl" style={{ color: gold }}>
        {n}
      </p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] sm:text-sm" style={{ color: soft }}>
        {label}
      </p>
    </div>
  );
}

/** Aparece con un pequeño movimiento cuando entra en pantalla */
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`recap-reveal ${seen ? "recap-seen" : ""} ${className}`}>
      {children}
    </div>
  );
}

/** Las fotos de un día, apiladas como instantáneas; al pasar el cursor o tocarlas se abren en abanico */
function Fan({ photos, onOpen }: { photos: FiestaPhoto[]; onOpen: (p: FiestaPhoto) => void }) {
  const top = photos.slice(0, 4);
  return (
    <div className="recap-fan relative mx-auto h-56 w-full max-w-[21rem] sm:h-64 sm:max-w-[26rem]">
      {top.map((p, i) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onOpen(p)}
          aria-label={`Ver foto de ${p.comunidad}, ${p.label}`}
          className="recap-card absolute left-1/2 top-1/2 w-36 cursor-zoom-in rounded-md p-1.5 pb-2 text-left outline-none focus-visible:ring-4 focus-visible:ring-[#f5c867] sm:w-44 sm:p-2 sm:pb-2.5"
          style={{ ["--o" as string]: i - (top.length - 1) / 2, zIndex: i + 1, background: "#fffdf8", boxShadow: "0 18px 36px -14px rgba(0,0,0,0.85)" }}
        >
          <img src={getOptimizedUrl(p.url, { w: 480 })} alt="" loading="lazy" className="aspect-square w-full rounded-sm object-cover" />
          <span className="mt-1.5 block truncate text-xs font-semibold" style={{ color: "#1c2b4a" }}>
            {p.comunidad}
          </span>
        </button>
      ))}
      {photos.length > top.length && (
        <span className="absolute -bottom-1 right-2 z-10 rounded-full px-3 py-1 text-xs font-bold" style={{ background: gold, color: "#3b2600" }}>
          +{photos.length - top.length} fotos
        </span>
      )}
    </div>
  );
}

/**
 * El día de la fiesta en las comunidades: una foto grande que va cambiando sola, con un
 * acercamiento lento, y debajo un mosaico con todas. Se puede mirar una sola comunidad.
 */
function FeastDayPhotos({ photos, onOpen }: { photos: FiestaPhoto[]; onOpen: (p: FiestaPhoto) => void }) {
  const comunidades = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of photos) m.set(p.comunidad, (m.get(p.comunidad) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [photos]);
  const [com, setCom] = useState<string | null>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  // Sin filtro, las comunidades se alternan para que ninguna pase toda seguida
  const list = useMemo(() => {
    if (com) return photos.filter((p) => p.comunidad === com);
    const groups = comunidades.map(([c]) => photos.filter((p) => p.comunidad === c));
    const out: FiestaPhoto[] = [];
    for (let k = 0; out.length < photos.length; k++) for (const g of groups) if (g[k]) out.push(g[k]);
    return out;
  }, [photos, comunidades, com]);
  useEffect(() => {
    if (list.length < 2 || paused) return;
    const t = setInterval(() => setI((x) => x + 1), 4600);
    return () => clearInterval(t);
  }, [list.length, paused]);
  if (list.length === 0) return null;
  const cur = list[i % list.length];
  const prev = list[(i - 1 + list.length) % list.length];
  const go = (d: number) => setI((x) => (x + d + list.length * 1000) % list.length);
  const pocas = list.length < 6;

  return (
    <div className="mt-10">
      {comunidades.length > 1 && (
        <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Comunidades">
          {[[null, photos.length] as const, ...comunidades.map(([c, n]) => [c, n] as const)].map(([c, n]) => {
            const on = com === c;
            return (
              <button
                key={c ?? "todas"}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => { setCom(c); setI(0); }}
                className="min-h-11 rounded-full px-4 text-sm font-semibold transition"
                style={on ? { background: gold, color: "#3b2600", boxShadow: "0 3px 0 #9a6504" } : { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(245,200,103,0.4)", color: "#fff" }}
              >
                {c ?? "Todas"} <span style={{ opacity: 0.75 }}>· {n}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* La foto grande */}
      <div
        className="relative mx-auto mt-6 aspect-[4/5] w-full max-w-5xl overflow-hidden rounded-[2rem] sm:aspect-[16/9]"
        style={{ boxShadow: `0 0 0 2px ${gold}, 0 0 0 9px rgba(245,200,103,0.14), 0 40px 90px -30px rgba(245,184,61,0.55)`, background: "#060d1c" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {list.length > 1 && <img key={`p-${prev.id}`} src={getOptimizedUrl(prev.url, { w: 1600 })} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover" />}
        <img key={cur.id} src={getOptimizedUrl(cur.url, { w: 1600 })} alt={cur.caption ?? `${cur.comunidad} en la fiesta`} className="recap-kb absolute inset-0 h-full w-full object-cover" />
        <button type="button" onClick={() => onOpen(cur)} aria-label="Ver esta foto en grande" className="absolute inset-0 cursor-zoom-in outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#f5c867]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-5 pt-24 sm:px-8 sm:pb-7" style={{ background: "linear-gradient(to top, rgba(4,10,24,0.95), transparent)" }}>
          <p key={cur.id} className="recap-name font-display text-2xl font-semibold sm:text-4xl" style={{ color: "#fff" }}>
            {cur.comunidad}
          </p>
          {cur.caption && <p className="mt-1 text-sm sm:text-base" style={{ color: soft }}>{cur.caption}</p>}
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: gold }}>
            {(i % list.length) + 1} de {list.length}
          </p>
        </div>
        {list.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full" style={{ background: "rgba(4,10,24,0.6)", color: "#fff" }}>
              <ArrowLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Foto siguiente" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full" style={{ background: "rgba(4,10,24,0.6)", color: "#fff" }}>
              <ArrowRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      {/* El mosaico con todas */}
      <div
        className={`mx-auto mt-4 grid max-w-5xl grid-flow-dense gap-2 sm:gap-3 ${pocas ? "auto-rows-[9rem] sm:auto-rows-[14rem]" : "auto-rows-[8.5rem] grid-cols-2 sm:auto-rows-[11rem] sm:grid-cols-4"}`}
        style={pocas ? { gridTemplateColumns: `repeat(${Math.min(list.length, 3)}, minmax(0, 1fr))` } : undefined}
      >
        {list.map((p, k) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpen(p)}
            aria-label={`Ver foto de ${p.comunidad}`}
            className={`recap-mosaic group relative cursor-zoom-in overflow-hidden rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-[#f5c867] ${pocas ? "" : k % 7 === 0 ? "col-span-2 row-span-2" : k % 7 === 4 ? "row-span-2" : ""}`}
            style={{ boxShadow: p.id === cur.id ? `0 0 0 3px ${gold}` : "0 0 0 1px rgba(245,200,103,0.3)" }}
          >
            <img src={getOptimizedUrl(p.url, { w: k % 7 === 0 ? 900 : 480 })} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <span className="absolute inset-x-0 bottom-0 truncate px-3 pb-2 pt-8 text-left text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" style={{ background: "linear-gradient(to top, rgba(4,10,24,0.9), transparent)", color: "#fff" }}>
              {p.comunidad}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FeastRecap() {
  const [show, setShow] = useState(PREVIEW);
  const [isAdmin, setIsAdmin] = useState(false);
  const [fiesta, setFiesta] = useState<FiestaPublic | null>(null);
  const [photos, setPhotos] = useState<FiestaPhoto[]>([]);
  const [faces, setFaces] = useState<Keepsake[]>([]);
  const [sky, setSky] = useState<FiestaSky | null>(null);
  const [tick, setTick] = useState(0);
  const [open, setOpen] = useState<FiestaPhoto | null>(null);
  const [all, setAll] = useState(false);
  const [faceOpen, setFaceOpen] = useState<Keepsake | null>(null);

  useEffect(() => {
    getFiesta(SLUG).then(setFiesta).catch(() => {});
  }, []);
  // Quién lo ve: todos si en el admin se abrió a todos; mientras tanto, solo administradores
  const PUBLICO = PREVIEW || Boolean(fiesta?.recapPublic);
  useEffect(() => {
    if (PUBLICO) setShow(true);
    if (!fiesta || !hasSession()) return;
    getMe(SLUG).then((m) => {
      const admin = Boolean(m?.user.isAdmin);
      setIsAdmin(admin);
      if (admin) setShow(true);
    });
  }, [PUBLICO, fiesta]);

  useEffect(() => {
    if (!show) return;
    getPhotos(SLUG).then(setPhotos).catch(() => {});
    getKeepsakes(SLUG).then(setFaces).catch(() => {});
    getSky(SLUG).then(setSky).catch(() => {});
  }, [show]);

  // Todos los jóvenes giran alrededor de la Medalla. El primer anillo son las doce estrellas;
  // cuando suben más de doce se abre un segundo anillo, y con más de treinta, un tercero.
  // Caben 54 a la vez; si llegan a ser más, las fotos se relevan de una en una.
  const n = faces.length;
  const rings = useMemo(() => {
    if (n <= STARS) return [{ places: STARS, count: n, start: 0 }];
    if (n <= 30) return [{ places: STARS, count: STARS, start: 0 }, { places: n - STARS, count: n - STARS, start: STARS }];
    const outer = Math.min(n - 30, 24);
    return [{ places: STARS, count: STARS, start: 0 }, { places: 18, count: 18, start: STARS }, { places: outer, count: outer, start: 30 }];
  }, [n]);
  const slots = Math.min(n, 54);
  useEffect(() => {
    if (slots === 0) return;
    const t = setInterval(() => setTick((x) => x + 1), 3200);
    return () => clearInterval(t);
  }, [slots]);
  const spot = slots ? tick % slots : 0;
  // Radio y tamaño de cada anillo (en % del cuadro), según cuántos anillos hay
  const layout = RING_LAYOUT[rings.length - 1];
  const cells = useMemo(
    () =>
      rings.map((ring, ri) =>
        Array.from({ length: ring.places }, (_, j) => {
          // Con menos de doce, se reparten por todo el círculo en vez de quedar juntos
          const k = ring.count < ring.places ? Array.from({ length: ring.count }, (_, x) => Math.floor((x * ring.places) / ring.count)).indexOf(j) : ring.start + j;
          // Cuántas veces se ha renovado esta estrella (solo si hay más jóvenes que lugares)
          const veces = n > slots && tick > k ? Math.floor((tick - k - 1) / slots) + 1 : 0;
          const face = k < 0 ? null : veces === 0 ? faces[k] : faces[(slots + k + (veces - 1) * slots) % n];
          const a = ((j + (ri % 2 ? 0.5 : 0)) / ring.places) * Math.PI * 2 - Math.PI / 2;
          return { k, face, left: 50 + layout.rings[ri].r * Math.cos(a), top: 50 + layout.rings[ri].r * Math.sin(a) };
        }),
      ),
    [faces, rings, layout, n, slots, tick],
  );
  const lit = cells.flat().find((c) => c.k === spot)?.face ?? null;

  // En la portada solo pasan las fotos que el equipo eligió en el admin. Mientras no haya
  // ninguna elegida, la vista previa de los administradores las muestra todas.
  const chosen = useMemo(() => photos.filter((p) => p.featured), [photos]);
  const mural = chosen.length > 0 ? chosen : PUBLICO ? [] : photos;
  /** Las fotos en el orden del camino: del día 1 al día 9 */
  const mixed = useMemo(() => [...mural].sort((a, b) => a.dayNumber - b.dayNumber), [mural]);
  /** Las fotos del día de la fiesta (lo que va después de los nueve días) */
  const feastPhotos = useMemo(() => mixed.filter((p) => p.dayNumber > 9), [mixed]);

  const step = useCallback(
    (d: number) => setOpen((o) => (o ? mixed[(mixed.findIndex((p) => p.id === o.id) + d + mixed.length) % mixed.length] : o)),
    [mixed],
  );
  useEffect(() => {
    if (!faceOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setFaceOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [faceOpen]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  if (!show || !fiesta || (photos.length === 0 && faces.length === 0)) return null;
  const year = fiesta.feastDate.slice(0, 4);

  return (
    <section aria-labelledby="recap-title" className="relative isolate min-h-screen overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36" style={{ background: "radial-gradient(120% 90% at 50% 0%, #14305f 0%, #0b1a33 45%, #060d1c 100%)", color: "#fff" }}>
      <style>{`
        @keyframes recap-twinkle { 0%,100% { opacity:.15; transform:scale(.7) } 50% { opacity:1; transform:scale(1.25) } }
        @keyframes recap-spin { to { transform: rotate(360deg) } }
        @keyframes recap-unspin { to { transform: translate(-50%,-50%) rotate(-360deg) } }
        @keyframes recap-rise { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:none } }
        .recap-ring { animation: recap-spin 110s linear infinite }
        .recap-star { transform: translate(-50%,-50%); animation: recap-unspin 110s linear infinite }
        .recap-ring-rev { animation: recap-spin 150s linear infinite reverse }
        .recap-star-rev { transform: translate(-50%,-50%); animation: recap-unspin 150s linear infinite reverse }
        .recap-rays { animation: recap-spin 160s linear infinite reverse }
        .recap-reveal { opacity: 0; transform: translateY(34px); transition: opacity .8s ease, transform .8s cubic-bezier(.2,.8,.2,1) }
        .recap-reveal.recap-seen { opacity: 1; transform: none }
        .recap-fan { --gap: 30px }
        .recap-card { transform: translate(-50%,-50%) translateX(calc(var(--o) * var(--gap))) rotate(calc(var(--o) * 6deg)); transition: transform .5s cubic-bezier(.2,.8,.2,1) }
        .recap-fan:hover, .recap-fan:focus-within { --gap: 58px }
        .recap-fan:hover .recap-card, .recap-fan:focus-within .recap-card { transform: translate(-50%,-54%) translateX(calc(var(--o) * var(--gap))) rotate(calc(var(--o) * 2.5deg)) }
        .recap-card:hover, .recap-card:focus-visible { z-index: 20 !important; transform: translate(-50%,-58%) translateX(calc(var(--o) * var(--gap))) rotate(0deg) scale(1.08) !important }
        @media (min-width: 640px) { .recap-fan { --gap: 40px } .recap-fan:hover, .recap-fan:focus-within { --gap: 84px } }
        @keyframes recap-kb { from { opacity: 0; transform: scale(1.02) } 12% { opacity: 1 } to { opacity: 1; transform: scale(1.13) } }
        .recap-kb { animation: recap-kb 5.4s ease-out both }
        .recap-bead { animation: recap-pulse 3.2s ease-in-out infinite }
        @keyframes recap-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(245,184,61,0.55), 0 4px 0 #9a6504 } 50% { box-shadow: 0 0 0 12px rgba(245,184,61,0), 0 4px 0 #9a6504 } }
        .recap-name { animation: recap-rise .45s ease both }
        @media (prefers-reduced-motion: reduce) {
          .recap-ring, .recap-star, .recap-ring-rev, .recap-star-rev, .recap-rays, .recap-twinkle, .recap-name, .recap-bead, .recap-kb { animation: none !important }
          .recap-reveal { opacity: 1; transform: none; transition: none }
          .recap-card { transition: none }
        }
      `}</style>

      {/* Cielo de fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {SKY.map((p, i) => (
          <span key={i} className="recap-twinkle absolute rounded-full" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, background: "#ffe7a3", animation: `recap-twinkle ${p.d}s ease-in-out ${p.t}s infinite` }} />
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {!PUBLICO && (
          <p className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: soft }}>
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> Solo la ven los administradores. Para abrirla a todos: admin de la fiesta, «Mostrar a todos la página de recuerdo»
          </p>
        )}

        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.26em]" style={{ color: gold }}>
            Novena y fiesta · noviembre de {year}
          </p>
          <h1 id="recap-title" className="font-display mt-3 bg-gradient-to-b from-[#fff3c4] via-[#f5c867] to-[#e0a11c] bg-clip-text text-4xl font-semibold leading-[1.1] sm:text-6xl" style={{ color: "transparent" }}>
            Así vivió JMV Ecuador la Medalla Milagrosa
          </h1>
        </header>

        {/* Lo que se vivió, con palabras de la novena */}
        <Reveal className="mx-auto mt-10 max-w-3xl text-center">
          <p className="font-display text-2xl leading-snug sm:text-3xl" style={{ color: "#fff" }}>
            {RECAP_MESSAGE.lead}
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: soft }}>
            {RECAP_MESSAGE.body}
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: gold }}>
            {RECAP_MESSAGE.source}
          </p>
        </Reveal>

        {/* Los números del camino */}
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-y-8 rounded-3xl px-2 py-7 sm:grid-cols-4" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(245,200,103,0.3)" }}>
          <Count to={fiesta.comunidades} label="comunidades" />
          <Count to={fiesta.participants} label="jóvenes en camino" />
          <Count to={photos.length} label="fotos del mural" />
          <Count to={sky?.total ?? 0} label="medallas recibidas" />
        </div>

        {/* El camino de los nueve días: una estación por día, con su frase y sus fotos */}
        <div className="mt-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: gold }}>
              La novena
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold sm:text-5xl">Nueve días, nueve caminos</h2>
            {!PUBLICO && chosen.length === 0 && photos.length > 0 && (
              <p className="mx-auto mt-3 max-w-xl text-sm" style={{ color: soft }}>
                Aún no eliges fotos: ahora ves todas. En el admin de la fiesta, pestaña Fotos, marca «Portada» en las que quieras mostrar aquí.
              </p>
            )}
          </div>

          <ol className="relative mx-auto mt-12 max-w-5xl">
            {/* El hilo dorado que une los nueve días */}
            <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 lg:left-1/2 lg:-ml-px" style={{ background: "linear-gradient(to bottom, transparent, rgba(245,200,103,0.75) 6%, rgba(245,200,103,0.75) 94%, transparent)" }} />
            {fiesta.days
              .filter((d) => d.dayNumber <= 9)
              .map((d, i) => {
                const suyas = mixed.filter((p) => p.dayNumber === d.dayNumber);
                const izquierda = i % 2 === 0;
                return (
                  <li key={d.dayNumber} className="relative pb-14 pl-16 last:pb-0 lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-24 lg:pl-0">
                    <span aria-hidden="true" className="recap-bead absolute left-6 top-0 -ml-6 flex h-12 w-12 items-center justify-center rounded-full font-display text-xl font-bold lg:left-1/2 lg:top-1/2 lg:-mt-6" style={{ background: "linear-gradient(#ffd36e, #f0a81f)", color: "#3b2600", animationDelay: `${i * 0.35}s` }}>
                      {d.dayNumber}
                    </span>
                    <Reveal className={izquierda ? "lg:order-1 lg:text-right" : "lg:order-2"}>
                      <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: gold }}>
                        Día {d.dayNumber}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-semibold sm:text-3xl">{d.title ?? `Día ${d.dayNumber}`}</h3>
                      {RECAP_PHRASES[d.dayNumber] && (
                        <p className="font-display mt-3 text-lg italic leading-relaxed" style={{ color: soft }}>
                          «{RECAP_PHRASES[d.dayNumber]}»
                        </p>
                      )}
                    </Reveal>
                    <Reveal className={`mt-6 lg:mt-0 ${izquierda ? "lg:order-2" : "lg:order-1"}`}>
                      {suyas.length > 0 && <Fan photos={suyas} onOpen={setOpen} />}
                    </Reveal>
                  </li>
                );
              })}
          </ol>
        </div>

        {/* La fiesta: los jóvenes con su medalla giran alrededor de la Medalla */}
        {(faces.length > 0 || feastPhotos.length > 0) && (
          <div className="mt-24 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: gold }}>
              27 de noviembre
            </p>
            <h2 className="font-display mt-2 bg-gradient-to-b from-[#fff3c4] via-[#f5c867] to-[#e0a11c] bg-clip-text text-4xl font-semibold sm:text-6xl" style={{ color: "transparent" }}>
              Y llegó la fiesta
            </h2>
            {feastPhotos.length > 0 && (
              <p className="mx-auto mt-3 max-w-xl text-lg" style={{ color: soft }}>
                Así la celebraron las comunidades.
              </p>
            )}
          </div>
        )}
        {feastPhotos.length > 0 && <FeastDayPhotos photos={feastPhotos} onOpen={setOpen} />}
        {isAdmin && chosen.length > 0 && (
          <p className="mx-auto mt-4 max-w-2xl rounded-2xl px-4 py-3 text-center text-sm" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.22)", color: soft }}>
            Solo tú ves este aviso: del día de la fiesta hay {photos.filter((p) => p.dayNumber > 9).length} fotos y están elegidas {feastPhotos.length}. Para que salgan más, márcalas «Portada» en el admin de la fiesta, pestaña Fotos.
          </p>
        )}
        {faces.length > 0 && (
          <div className="mt-20 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
            <div className="text-center lg:order-2 lg:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: gold }}>
                {n > STARS ? "Las estrellas de la Medalla" : "Las doce estrellas"}
              </p>
              <h3 className="font-display mt-2 text-3xl font-semibold sm:text-4xl">Cada estrella es un joven que la lleva en el corazón</h3>
              <div className="mt-6 min-h-[5.5rem]" aria-live="polite">
                {lit && (
                  <div key={lit.userId} className="recap-name">
                    <p className="font-display text-2xl font-semibold" style={{ color: gold }}>
                      {lit.name}
                    </p>
                    {lit.comunidad && (
                      <p className="mt-1 text-base" style={{ color: soft }}>
                        {lit.comunidad}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                {faces.length} {faces.length === 1 ? "joven subió" : "jóvenes subieron"} su foto con la medalla
              </p>
              {faces.length > 1 && (
                <button
                  type="button"
                  onClick={() => setAll((v) => !v)}
                  aria-expanded={all}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(245,200,103,0.5)", color: "#fff" }}
                >
                  {all ? "Ocultar" : `Ver a ${faces.length === 2 ? "los dos" : "todos"}`}
                </button>
              )}
            </div>

            <div className="relative -mx-[5%] aspect-square w-[110%] sm:mx-auto sm:w-full lg:order-1" style={{ maxWidth: layout.max }}>
              <div aria-hidden="true" className="recap-rays absolute inset-[-12%] [background:repeating-conic-gradient(from_0deg,rgba(245,184,61,0.22)_0deg_4deg,transparent_4deg_15deg)] [mask-image:radial-gradient(circle,black_18%,transparent_66%)]" />
              <div aria-hidden="true" className="absolute rounded-full blur-3xl" style={{ inset: `${layout.medal - 1}%`, background: "rgba(245,184,61,0.35)" }} />
              <div className="absolute" style={{ inset: `${layout.medal}%` }}>
                <Medal earned={ALL} showFlip={false} />
              </div>
              {cells.map((ring, ri) => (
                <div key={ri} className={`${ri % 2 ? "recap-ring-rev" : "recap-ring"} absolute inset-0`}>
                  {ring.map((c, j) => {
                    const on = c.k === spot && Boolean(c.face);
                    return (
                      <div key={j} className={`${ri % 2 ? "recap-star-rev" : "recap-star"} absolute`} style={{ left: `${c.left}%`, top: `${c.top}%`, width: `${layout.rings[ri].size}%`, aspectRatio: "1", zIndex: on ? 2 : 1 }}>
                        {c.face ? (
                          <button
                            type="button"
                            onClick={() => setFaceOpen(c.face)}
                            aria-label={`Ver en grande la foto de ${c.face.name}`}
                            className="block h-full w-full cursor-zoom-in overflow-hidden rounded-full outline-none transition-all duration-700 focus-visible:ring-4 focus-visible:ring-white"
                            style={{
                              transform: on ? "scale(1.28)" : "scale(1)",
                              boxShadow: on ? `0 0 0 3px ${gold}, 0 0 34px 6px rgba(245,184,61,0.75)` : "0 0 0 2px rgba(245,200,103,0.55), 0 8px 20px -6px rgba(0,0,0,0.7)",
                            }}
                          >
                            <img key={c.face.userId} src={getOptimizedUrl(c.face.url, { w: 400 })} alt={`${c.face.name} con su medalla`} className="h-full w-full object-cover" />
                          </button>
                        ) : (
                          <div aria-hidden="true" className="flex h-full w-full items-center justify-center text-2xl sm:text-3xl" style={{ color: "rgba(245,200,103,0.5)" }}>
                            ✦
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Todos los jóvenes, sin importar cuántos sean: una cuadrícula que crece y se desplaza */}
      {all && (
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
          <ul className="grid max-h-[32rem] grid-cols-3 gap-x-3 gap-y-5 overflow-y-auto rounded-3xl p-5 sm:grid-cols-5 lg:grid-cols-8" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(245,200,103,0.3)" }}>
            {faces.map((f) => (
              <li key={f.userId} className="min-w-0 text-center">
                <button type="button" onClick={() => setFaceOpen(f)} aria-label={`Ver en grande la foto de ${f.name}`} className="mx-auto block w-full max-w-28 cursor-zoom-in rounded-full outline-none focus-visible:ring-4 focus-visible:ring-white">
                  <img src={getOptimizedUrl(f.url, { w: 240 })} alt="" loading="lazy" className="aspect-square w-full rounded-full object-cover" style={{ boxShadow: "0 0 0 2px rgba(245,200,103,0.6)" }} />
                </button>
                <p className="mt-2 truncate text-sm font-semibold" style={{ color: "#fff" }}>{f.name}</p>
                {f.comunidad && <p className="truncate text-xs" style={{ color: soft }}>{f.comunidad}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Las comunidades y sus estrellas */}
        {sky && sky.stars.some((s) => s.comunidad) && (
          <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {sky.stars
              .filter((s) => s.comunidad)
              .map((s) => (
                <li key={s.comunidad} className="rounded-full px-4 py-2 text-sm font-semibold" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(245,200,103,0.35)", color: "#fff" }}>
                  {s.comunidad} <span style={{ color: gold }}>✦ {s.n}</span>
                </li>
              ))}
          </ul>
        )}

        <div className="mx-auto mt-12 max-w-2xl text-center">
          <p className="font-display text-2xl italic leading-snug sm:text-3xl" style={{ color: "#fff" }}>
            «Oh María, sin pecado concebida, ruega por nosotros que recurrimos a ti»
          </p>
          <Link
            href={`/fiestas/${SLUG}`}
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-base font-bold transition active:translate-y-0.5"
            style={{ background: gold, color: "#3b2600", boxShadow: "0 4px 0 #9a6504" }}
          >
            Revivir el camino <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Un joven con su medalla, en grande */}
      {faceOpen && (
        <div role="dialog" aria-modal="true" aria-label={`Foto de ${faceOpen.name}`} className="fixed inset-0 z-[80] flex items-center justify-center p-4" style={{ background: "rgba(3,8,20,0.94)" }} onClick={() => setFaceOpen(null)}>
          <button type="button" autoFocus onClick={() => setFaceOpen(null)} aria-label="Cerrar" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "rgba(255,255,255,0.14)", color: "#fff" }}>
            <X className="h-6 w-6" />
          </button>
          <figure className="max-h-full max-w-xl text-center" onClick={(e) => e.stopPropagation()}>
            <img src={getOptimizedUrl(faceOpen.url, { w: 1080 })} alt={`${faceOpen.name} con su medalla`} className="max-h-[74vh] w-auto rounded-3xl object-contain" style={{ boxShadow: `0 0 0 3px ${gold}, 0 0 60px 4px rgba(245,184,61,0.45)` }} />
            <figcaption className="mt-4">
              <span className="font-display block text-2xl font-semibold" style={{ color: gold }}>{faceOpen.name}</span>
              {faceOpen.comunidad && <span className="block text-base" style={{ color: soft }}>{faceOpen.comunidad}</span>}
            </figcaption>
          </figure>
        </div>
      )}

      {/* Foto en grande */}
      {open && (
        <div role="dialog" aria-modal="true" aria-label={`Foto de ${open.comunidad}`} className="fixed inset-0 z-[80] flex items-center justify-center p-4" style={{ background: "rgba(3,8,20,0.94)" }} onClick={() => setOpen(null)}>
          <button type="button" autoFocus onClick={() => setOpen(null)} aria-label="Cerrar" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "rgba(255,255,255,0.14)", color: "#fff" }}>
            <X className="h-6 w-6" />
          </button>
          {mixed.length > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Foto anterior" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full" style={{ background: "rgba(255,255,255,0.14)", color: "#fff" }}>
                <ArrowLeft className="h-6 w-6" />
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Foto siguiente" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full" style={{ background: "rgba(255,255,255,0.14)", color: "#fff" }}>
                <ArrowRight className="h-6 w-6" />
              </button>
            </>
          )}
          <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img src={getOptimizedUrl(open.url, { w: 1600 })} alt={open.caption ?? `${open.comunidad}, ${open.label}`} className="max-h-[78vh] w-auto rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center">
              <span className="block text-lg font-semibold" style={{ color: "#fff" }}>{open.comunidad}</span>
              <span className="block text-sm" style={{ color: gold }}>
                {open.label}
                {open.caption ? ` · ${open.caption}` : ""}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
