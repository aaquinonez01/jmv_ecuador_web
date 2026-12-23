"use client";

import { createContext, useContext } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Map } from "lucide-react";
import { hrefFormacion, hrefRuta, type Posicion } from "../catalogo";

// Navegación de una ruta formativa: cada formación es una estación del camino. La portada
// de la formación recibe su posición (del catálogo administrable) y la comparte por
// contexto, así llega también al cierre dentro de la pantalla completa.

const PosicionCtx = createContext<Posicion | null>(null);
export const PosicionProvider = PosicionCtx.Provider;
export const usePosicion = () => useContext(PosicionCtx);

/** «Ruta mariana · Dogma 2 de 4» con el camino en puntos */
export function EstacionActual() {
  const p = usePosicion();
  if (!p) return null;
  return (
    <Link
      href={hrefRuta(p.ruta.slug)}
      className="inline-flex items-center gap-3 rounded-full bg-white/10 py-1.5 pl-3 pr-4 text-sm ring-1 ring-white/15 transition hover:bg-white/15"
      aria-label={`${p.ruta.name}: ${p.ruta.stationWord.toLowerCase()} ${p.numero} de ${p.total}. Ver la ruta`}
    >
      <span className="flex items-center gap-1" aria-hidden="true">
        {p.estaciones.map((e, i) => (
          <span
            key={e.slug}
            className={`h-2.5 rounded-full transition-all ${
              i + 1 === p.numero ? "w-6 bg-[#ffd36e]" : e.abierta ? "w-2.5 bg-white/60" : "w-2.5 border border-dashed border-white/50"
            }`}
          />
        ))}
      </span>
      <span className="font-semibold">
        {p.ruta.name} · {p.ruta.stationWord} {p.numero} de {p.total}
      </span>
    </Link>
  );
}

/** Lo que sigue en el camino: la siguiente estación (o volver a la ruta si aún no está lista) */
export function SiguienteEstacion({ compacto = false }: { compacto?: boolean }) {
  const p = usePosicion();
  if (!p) return null;
  const sig = p.siguiente;
  const rutaHref = hrefRuta(p.ruta.slug);
  return (
    <div className={`rounded-3xl bg-gradient-to-br from-[#16335f] to-[#0d1f3d] ring-1 ring-[#ffd36e]/40 ${compacto ? "p-5" : "p-6 sm:p-8"}`}>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ffd36e]">
        <Map className="h-4 w-4" aria-hidden="true" /> Sigue la {p.ruta.name}
      </p>
      {sig ? (
        <>
          <p className="mt-2 text-sm text-white/60">
            {p.ruta.stationWord} {p.numero + 1} de {p.total}
            {sig.label ? ` · ${sig.label}` : ""}
          </p>
          <p className={`font-display font-semibold leading-tight ${compacto ? "text-[1.35em]" : "text-2xl sm:text-3xl"}`}>{sig.title}</p>
          {sig.hook && <p className="mt-2 leading-relaxed text-white/80">❓ {sig.hook}</p>}
          {sig.abierta ? (
            <Link
              href={hrefFormacion(sig.slug)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffd36e] px-6 py-3.5 font-bold text-[#3b2600] shadow-[0_4px_0_#b07d12] transition hover:translate-y-[-1px] sm:w-auto"
            >
              Ir a la siguiente {p.ruta.stationWord.toLowerCase()} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          ) : (
            <>
              <p className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/80">🔒 Próximamente</p>
              <Link
                href={rutaHref}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#0f2547] transition hover:translate-y-[-1px] sm:inline-flex sm:w-auto"
              >
                <Map className="h-5 w-5" aria-hidden="true" /> Volver a la {p.ruta.name}
              </Link>
            </>
          )}
        </>
      ) : (
        <>
          <p className="mt-2 font-display text-2xl font-semibold">¡Llegaste al final de la ruta! 🎉</p>
          <Link href={rutaHref} className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#0f2547]">
            <Map className="h-5 w-5" aria-hidden="true" /> Ver toda la ruta
          </Link>
        </>
      )}
      {!compacto && p.anterior?.abierta && (
        <Link href={hrefFormacion(p.anterior.slug)} className="mt-5 flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {p.ruta.stationWord} anterior: {p.anterior.title}
        </Link>
      )}
    </div>
  );
}
