import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

// Acceso a las formaciones interactivas desde /formacion
const FORMACIONES = [
  {
    href: "/formacion/inmaculada-concepcion",
    titulo: "María, Inmaculada Concepción",
    texto: "Si no tuvo pecado, ¿por qué llama a Dios «mi Salvador»? Con la Medalla Milagrosa.",
    nuevo: true,
  },
  {
    href: "/formacion/maria-madre-de-dios",
    titulo: "María, Madre de Dios",
    texto: "¿Cómo puede ser Madre de Dios si Dios es eterno? Tócalo, juégalo y récalo.",
    nuevo: false,
  },
];

export default function InteractivasCta() {
  return (
    <section className="px-4 pt-12 sm:pt-16">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_85%_0%,#1d4e8a_0%,#0f2547_55%,#070d1d_100%)] p-6 text-white shadow-xl sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.4px)", backgroundSize: "22px 22px" }}
        />
        <div className="relative flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#ffd36e] text-[#3b2600]">
            <Sparkles className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ffd36e]">Formaciones interactivas</p>
            <p className="mt-1 font-display text-2xl font-semibold sm:text-3xl">Vívelas en tu celular o con tu comunidad</p>
          </div>
        </div>
        <div className="relative mt-6 grid gap-3 md:grid-cols-2">
          {FORMACIONES.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className="group flex flex-col rounded-2xl bg-white/[0.08] p-5 ring-1 ring-white/15 transition hover:bg-white/[0.14]"
            >
              {f.nuevo && <span className="mb-2 self-start rounded-full bg-[#ffd36e] px-2.5 py-0.5 text-xs font-bold text-[#3b2600]">Nuevo</span>}
              <span className="font-display text-xl font-semibold">{f.titulo}</span>
              <span className="mt-1 flex-1 text-white/80">{f.texto}</span>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-[#ffd36e] transition group-hover:translate-x-1">
                Vivirla <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
