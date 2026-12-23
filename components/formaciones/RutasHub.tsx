import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import ArteFormacion from "./ArteFormacion";
import { EJES, abierta, arteDe, hrefRuta, type Catalogo } from "./catalogo";

// /formacion/interactivas: las rutas formativas agrupadas por los cinco ejes de JMV.
// Eje → ruta → estación; todo viene del catálogo administrable.

export default function RutasHub({ catalogo }: { catalogo: Catalogo }) {
  return (
    <div className="bg-[#070d1d] pb-20 text-white">
      <section className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_50%_0%,#1d4e8a_0%,#0f2547_50%,#070d1d_100%)] px-4 pb-14 pt-28 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.4px)", backgroundSize: "24px 24px" }}
        />
        <div className="relative mx-auto max-w-5xl">
          <nav aria-label="Ruta" className="text-sm text-white/60">
            <Link href="/formacion" className="hover:text-white">
              Formación
            </Link>{" "}
            <ChevronRight className="inline h-3.5 w-3.5" aria-hidden="true" /> Formaciones interactivas
          </nav>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-[#ffd36e]">Tocar · jugar · rezar</p>
          <h1 className="mt-2 font-display text-5xl font-semibold leading-[1.05] sm:text-7xl">Formaciones interactivas</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Rutas para crecer en la fe paso a paso, organizadas por los cinco ejes formativos de JMV. Cada ruta es un camino de estaciones: vívelas en tu celular
            o con tu comunidad, y suma puntos al completarlas.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-4 pt-12">
        {EJES.map((eje) => {
          const rutas = catalogo.routes.filter((r) => r.axis === eje.id);
          return (
            <section key={eje.id} aria-labelledby={`eje-${eje.id}`}>
              <h2 id={`eje-${eje.id}`} className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-3xl">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-2xl" aria-hidden="true">
                  {eje.emoji}
                </span>
                {eje.nombre}
              </h2>
              {rutas.length === 0 ? (
                <p className="mt-4 rounded-3xl border-2 border-dashed border-white/15 p-5 text-white/60">✨ Pronto, nuevas rutas para este eje.</p>
              ) : (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {rutas.map((r) => {
                    const abiertas = r.lessons.filter(abierta);
                    const artes = abiertas.map((l) => arteDe(l.slug)).filter((a): a is NonNullable<typeof a> => Boolean(a));
                    return (
                      <Link
                        key={r.slug}
                        href={hrefRuta(r.slug)}
                        className="group grid overflow-hidden rounded-3xl bg-gradient-to-br from-[#16335f] to-[#0d1f3d] ring-1 ring-white/10 transition hover:ring-[#ffd36e]/60 sm:grid-cols-[150px_1fr]"
                      >
                        <div className="relative grid h-40 place-items-center bg-[radial-gradient(circle_at_50%_40%,rgba(255,211,110,0.25),transparent_70%)] sm:h-auto" aria-hidden="true">
                          {artes.slice(0, 3).map((a, i) => (
                            <div
                              key={a + i}
                              className="absolute w-20 drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)] transition duration-500 group-hover:scale-105"
                              style={{ transform: `translateX(${(i - (Math.min(artes.length, 3) - 1) / 2) * 34}px) rotate(${(i - 1) * 8}deg)`, zIndex: i === 1 ? 2 : 1 }}
                            >
                              <ArteFormacion arte={a} glow={i === 1} />
                            </div>
                          ))}
                          {artes.length === 0 && <span className="text-5xl">✨</span>}
                        </div>
                        <div className="p-5 sm:p-6">
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffd36e]">{r.name}</p>
                          <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">{r.motto || r.name}</h3>
                          {r.subtitle && <p className="font-display italic text-[#ffd36e]/90">{r.subtitle}</p>}
                          <p className="mt-3 text-sm text-white/70">
                            🗺️ {r.lessons.length} {r.lessons.length === 1 ? "estación" : "estaciones"} · {abiertas.length}{" "}
                            {abiertas.length === 1 ? "abierta" : "abiertas"}
                          </p>
                          <span className="mt-4 inline-flex items-center gap-2 font-semibold transition group-hover:translate-x-1">
                            Recorrer la ruta <ArrowRight className="h-5 w-5" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
