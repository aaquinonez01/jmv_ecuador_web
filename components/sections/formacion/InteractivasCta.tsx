import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArteFormacion from "@/components/formaciones/ArteFormacion";
import { RUTA_MARIANA, disponibles } from "@/components/formaciones/catalogo";

// Acceso a la Ruta mariana (formaciones interactivas) desde /formacion
export default function InteractivasCta() {
  const abiertas = disponibles(RUTA_MARIANA);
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
              ✨ Formaciones interactivas · {RUTA_MARIANA.nombre}
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">{RUTA_MARIANA.lema}</h2>
            <p className="mt-1 font-display text-xl italic text-[#ffd36e]">{RUTA_MARIANA.subtitulo}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-white/85">
              ¿Sabrías explicar por qué María es Madre de Dios, o por qué es inmaculada si dice «mi Salvador»? Descúbrelo tocando, jugando y rezando: en tu celular o
              con tu comunidad. Cada estación suma puntos.
            </p>
            <ol className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {RUTA_MARIANA.formaciones.map((f, i) => (
                <li
                  key={f.dogma}
                  className={`rounded-2xl p-3 text-sm ${f.estado === "disponible" ? "bg-white/[0.12] ring-1 ring-[#ffd36e]/50" : "border border-dashed border-white/20 text-white/55"}`}
                >
                  <span className="text-xs font-bold text-[#ffd36e]">Dogma {i + 1}</span>
                  <span className="block font-semibold leading-snug">{f.dogma}</span>
                  <span className="mt-0.5 block text-xs">{f.estado === "disponible" ? "✓ Disponible" : "🔒 Pronto"}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/formacion/interactivas"
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#ffd36e] px-6 py-3.5 font-bold text-[#3b2600] shadow-[0_4px_0_#b07d12] transition hover:translate-y-[-1px]"
            >
              Recorrer la Ruta mariana <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative order-first mx-auto h-52 w-60 md:order-last md:h-60 md:w-64" aria-hidden="true">
            {abiertas.map((f, i) => (
              <Link
                key={f.slug}
                href={f.href}
                tabIndex={-1}
                className={`absolute w-36 drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] transition duration-300 hover:z-10 hover:scale-105 ${
                  i % 2 === 0 ? "left-0 top-0 -rotate-6" : "bottom-0 right-0 rotate-6"
                }`}
              >
                <ArteFormacion arte={f.arte} glow={i % 2 === 1} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
