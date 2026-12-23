import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArteFormacion from "@/components/formaciones/ArteFormacion";
import { HUB_HREF, abierta, arteDe, ejeDe } from "@/components/formaciones/catalogo";
import { fetchCatalogo } from "@/lib/formaciones/catalogo.server";

// Puerta de entrada a las formaciones interactivas desde /formacion: una sola, hacia las rutas
export default async function InteractivasCta() {
  const { routes } = await fetchCatalogo();
  if (routes.length === 0) return null;
  const artes = routes
    .flatMap((r) => r.lessons.filter(abierta).map((l) => arteDe(l.slug)))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .slice(0, 3);
  const estaciones = routes.reduce((s, r) => s + r.lessons.length, 0);

  return (
    <section className="px-4 pt-12 sm:pt-16">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_85%_0%,#1d4e8a_0%,#0f2547_55%,#070d1d_100%)] text-white shadow-xl">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.4px)", backgroundSize: "22px 22px" }}
        />
        <div className="relative grid items-center gap-6 p-6 sm:p-10 md:grid-cols-[1fr_300px]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#ffd36e] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#3b2600]">
              ✨ Formaciones interactivas
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">Tocar, jugar y rezar</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/85">
              Rutas para crecer en la fe paso a paso: preguntas reales, juegos y pausas de oración. Vívelas en tu celular o con tu comunidad, y suma puntos en
              cada estación.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {routes.map((r) => {
                const eje = ejeDe(r.axis);
                return (
                  <li key={r.slug} className="rounded-2xl bg-white/[0.12] p-3 text-sm ring-1 ring-[#ffd36e]/40">
                    <span className="text-xs font-bold text-[#ffd36e]">
                      {eje.emoji} {eje.nombre}
                    </span>
                    <span className="block font-semibold leading-snug">
                      {r.name}
                      {r.subtitle ? ` · ${r.subtitle}` : ""}
                    </span>
                    <span className="mt-0.5 block text-xs text-white/70">
                      {r.lessons.filter(abierta).length} de {r.lessons.length} estaciones abiertas
                    </span>
                  </li>
                );
              })}
            </ul>
            <Link
              href={HUB_HREF}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#ffd36e] px-6 py-3.5 font-bold text-[#3b2600] shadow-[0_4px_0_#b07d12] transition hover:translate-y-[-1px]"
            >
              Ver las formaciones <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <p className="mt-3 text-xs text-white/55">
              {routes.length} {routes.length === 1 ? "ruta" : "rutas"} · {estaciones} estaciones
            </p>
          </div>
          <div className="relative order-first mx-auto h-52 w-72 md:order-last md:h-60 md:w-80" aria-hidden="true">
            {artes.map((a, i) => {
              const pos = ["left-0 top-6 -rotate-12", "left-1/2 top-0 z-10 -translate-x-1/2", "right-0 top-6 rotate-12"][artes.length === 1 ? 1 : i];
              return (
                <div key={a + i} className={`absolute w-28 drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] md:w-32 ${pos}`}>
                  <ArteFormacion arte={a} glow={i === 1} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
