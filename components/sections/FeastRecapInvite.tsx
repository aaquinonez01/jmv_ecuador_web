"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, EyeOff } from "lucide-react";
import Medal from "@/components/fiestas/Medal";
import { getFiesta, getMe, hasSession } from "@/lib/fiestas/api";
import type { FiestaPublic } from "@/lib/fiestas/types";
import { RECAP_PREVIEW, RECAP_SLUG } from "@/lib/fiestas/recap";

const ALL = new Set(["rayos", "globo", "serpiente", "inscripcion", "maria", "m", "cruz", "corazones", "estrellas", "medalla"]);
const gold = "#f5c867";

// Invitación en la portada a la página «Así vivimos la Medalla Milagrosa».
// Mientras la página no sea pública, solo la ven los administradores.
export default function FeastRecapInvite() {
  const [show, setShow] = useState(RECAP_PREVIEW);
  const [fiesta, setFiesta] = useState<FiestaPublic | null>(null);

  useEffect(() => {
    getFiesta(RECAP_SLUG).then(setFiesta).catch(() => {});
  }, []);
  // Se abre a todos desde el admin de la fiesta; mientras tanto, solo administradores
  const publico = RECAP_PREVIEW || Boolean(fiesta?.recapPublic);
  useEffect(() => {
    if (publico) return setShow(true);
    if (!fiesta || !hasSession()) return;
    getMe(RECAP_SLUG).then((m) => setShow(Boolean(m?.user.isAdmin)));
  }, [publico, fiesta]);

  if (!show || !fiesta) return null;
  return (
    <section aria-labelledby="recap-invite" className="px-4 py-10 sm:px-6 sm:py-14">
      <div
        className="relative isolate mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-[2rem] px-6 py-9 text-center sm:flex-row sm:gap-9 sm:px-10 sm:text-left"
        style={{ background: "radial-gradient(120% 140% at 0% 0%, #1d4e8a 0%, #0b1a33 55%, #060d1c 100%)", color: "#fff", boxShadow: "0 4px 0 rgba(154,101,4,0.55), 0 24px 60px -20px rgba(11,26,51,0.7)", border: "1px solid rgba(245,200,103,0.5)" }}
      >
        <div aria-hidden="true" className="absolute -left-40 -top-40 -z-10 h-[34rem] w-[34rem] [background:repeating-conic-gradient(from_0deg,rgba(245,184,61,0.2)_0deg_4deg,transparent_4deg_15deg)] [mask-image:radial-gradient(circle,black_18%,transparent_64%)]" />
        <div className="w-28 shrink-0 sm:w-32">
          <Medal earned={ALL} showFlip={false} />
        </div>
        <div className="min-w-0 flex-1">
          {!publico && (
            <p className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.8)" }}>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> Solo la ven los administradores
            </p>
          )}
          <p className="text-xs font-bold uppercase tracking-[0.24em]" style={{ color: gold }}>
            Novena y fiesta · noviembre de {fiesta.feastDate.slice(0, 4)}
          </p>
          <h2 id="recap-invite" className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: "#fff" }}>
            Así vivió JMV Ecuador la Medalla Milagrosa
          </h2>
          <p className="mt-2 text-base" style={{ color: "rgba(255,255,255,0.78)" }}>
            {fiesta.comunidades} comunidades y {fiesta.participants} jóvenes caminaron nueve días y celebraron la fiesta.
          </p>
        </div>
        <Link
          href={`/fiestas/${RECAP_SLUG}/recuerdo`}
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-7 text-base font-bold transition active:translate-y-0.5"
          style={{ background: gold, color: "#3b2600", boxShadow: "0 4px 0 #9a6504" }}
        >
          Ver cómo la vivimos <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
