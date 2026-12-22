import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

// Acceso a las formaciones interactivas desde /formacion
export default function InteractivasCta() {
  return (
    <section className="px-4 pt-12 sm:pt-16">
      <Link
        href="/formacion/maria-madre-de-dios"
        className="group relative mx-auto flex max-w-5xl flex-col gap-4 overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_85%_0%,#1d4e8a_0%,#0f2547_55%,#070d1d_100%)] p-6 text-white shadow-xl sm:flex-row sm:items-center sm:p-8"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.4px)", backgroundSize: "22px 22px" }}
        />
        <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#ffd36e] text-[#3b2600]">
          <Sparkles className="h-8 w-8" aria-hidden="true" />
        </span>
        <span className="relative flex-1">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ffd36e]">Nuevo · Formación interactiva</span>
          <span className="mt-1 block font-display text-2xl font-semibold sm:text-3xl">María, Madre de Dios</span>
          <span className="mt-1 block text-white/80">
            ¿Cómo puede María ser Madre de Dios si Dios es eterno? Tócalo, juégalo y récalo: en tu celular o con tu comunidad.
          </span>
        </span>
        <span className="relative inline-flex items-center gap-2 self-start rounded-2xl bg-white px-5 py-3 font-semibold text-[#0f2547] transition group-hover:translate-x-1 sm:self-center">
          Vivirla <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </Link>
    </section>
  );
}
