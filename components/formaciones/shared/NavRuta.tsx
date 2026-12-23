"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Map } from "lucide-react";
import { RUTA_HREF, RUTA_MARIANA, posicion } from "../catalogo";

// Navegación de la Ruta mariana: cada formación es una estación del camino. Se llega a
// ella desde la ruta y al terminar se sigue a la siguiente estación.

/** «Ruta mariana · Estación 2 de 4» con el camino en puntos */
export function EstacionActual({ slug }: { slug: string }) {
  const p = posicion(slug);
  if (!p) return null;
  return (
    <Link
      href={RUTA_HREF}
      className="inline-flex items-center gap-3 rounded-full bg-white/10 py-1.5 pl-3 pr-4 text-sm ring-1 ring-white/15 transition hover:bg-white/15"
      aria-label={`${RUTA_MARIANA.nombre}: estación ${p.numero} de ${p.total}. Ver la ruta`}
    >
      <span className="flex items-center gap-1" aria-hidden="true">
        {RUTA_MARIANA.formaciones.map((f, i) => (
          <span
            key={f.dogma}
            className={`h-2.5 rounded-full transition-all ${
              i + 1 === p.numero ? "w-6 bg-[#ffd36e]" : f.estado === "disponible" ? "w-2.5 bg-white/60" : "w-2.5 border border-dashed border-white/50"
            }`}
          />
        ))}
      </span>
      <span className="font-semibold">
        {RUTA_MARIANA.nombre} · Estación {p.numero} de {p.total}
      </span>
    </Link>
  );
}

/** Lo que sigue en el camino: la siguiente estación (o volver a la ruta si aún no está lista) */
export function SiguienteEstacion({ slug, compacto = false, onGo }: { slug: string; compacto?: boolean; onGo?: () => void }) {
  const p = posicion(slug);
  if (!p) return null;
  const sig = p.siguiente;
  const abierta = sig && sig.estado === "disponible";
  return (
    <div className={`rounded-3xl bg-gradient-to-br from-[#16335f] to-[#0d1f3d] ring-1 ring-[#ffd36e]/40 ${compacto ? "p-5" : "p-6 sm:p-8"}`}>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ffd36e]">
        <Map className="h-4 w-4" aria-hidden="true" /> Sigue la {RUTA_MARIANA.nombre}
      </p>
      {sig ? (
        <>
          <p className="mt-2 text-sm text-white/60">
            Estación {p.numero + 1} de {p.total} · {sig.dogma}
          </p>
          <p className={`font-display font-semibold leading-tight ${compacto ? "text-[1.35em]" : "text-2xl sm:text-3xl"}`}>{sig.titulo}</p>
          <p className="mt-2 leading-relaxed text-white/80">❓ {sig.gancho}</p>
          {abierta ? (
            <Link
              href={sig.href}
              onClick={onGo}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffd36e] px-6 py-3.5 font-bold text-[#3b2600] shadow-[0_4px_0_#b07d12] transition hover:translate-y-[-1px] sm:w-auto"
            >
              Ir a la siguiente estación <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          ) : (
            <>
              <p className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/80">🔒 Próximamente</p>
              <Link
                href={RUTA_HREF}
                onClick={onGo}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#0f2547] transition hover:translate-y-[-1px] sm:w-auto sm:inline-flex"
              >
                <Map className="h-5 w-5" aria-hidden="true" /> Volver a la Ruta mariana
              </Link>
            </>
          )}
        </>
      ) : (
        <>
          <p className="mt-2 font-display text-2xl font-semibold">¡Llegaste a la última estación! 🎉</p>
          <Link
            href={RUTA_HREF}
            onClick={onGo}
            className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#0f2547]"
          >
            <Map className="h-5 w-5" aria-hidden="true" /> Ver toda la ruta
          </Link>
        </>
      )}
      {!compacto && p.anterior && p.anterior.estado === "disponible" && (
        <Link href={p.anterior.href} className="mt-5 flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Estación anterior: {p.anterior.titulo}
        </Link>
      )}
    </div>
  );
}
