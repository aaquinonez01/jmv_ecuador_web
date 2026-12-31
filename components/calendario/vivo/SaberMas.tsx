"use client";
// «¿Quieres saber más y resolver tus dudas?»: el botón grande hacia la formación de la fecha,
// y una píldora flotante en el celular para tenerlo siempre a mano.

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Personaje, { type PersonajeId } from "./Personaje";

export function SaberMasCard({ href, label, personaje, id }: { href: string; label: string; personaje: PersonajeId; id?: string }) {
  const reduce = useReducedMotion();
  return (
    <Link
      id={id}
      href={href}
      className="group relative flex items-center gap-3 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0f2547] via-[#1d4e8a] to-[#2f6fbf] p-5 text-white shadow-[0_18px_40px_-12px_rgba(15,37,71,0.6)] ring-2 ring-accent-gold/60 transition hover:-translate-y-0.5 sm:gap-5 sm:p-7"
    >
      {/* Brillo que pasa */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-white/15"
          animate={{ x: ["0%", "450%"] }}
          transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.5 }}
        />
      )}
      <div className="w-20 shrink-0 sm:w-28" aria-hidden="true">
        <Personaje id={personaje} animo="feliz" saluda className="h-auto w-full" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-accent-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#3b2600]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden /> Formación interactiva
        </p>
        <p className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">¿Quieres saber más y resolver tus dudas?</p>
        <p className="mt-1 text-white/85">{label}</p>
        <span className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-2xl bg-white px-4 font-semibold text-[#0f2547] shadow-[0_4px_0_#9fb3cf] transition group-active:translate-y-0.5">
          Vamos <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

/** Píldora fija abajo (solo celular): aparece después de la historia y se oculta si el botón grande está a la vista */
export function SaberMasFlotante({ href, targetId, despuesDe }: { href: string; targetId: string; despuesDe?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById(targetId);
      const r = el?.getBoundingClientRect();
      const visible = r ? r.top < window.innerHeight && r.bottom > 0 : false;
      // Solo cuando ya pasaron la historia (para que no se vayan antes de verla)
      const ancla = despuesDe ? document.getElementById(despuesDe)?.getBoundingClientRect() : null;
      const pasada = ancla ? ancla.top < window.innerHeight * 0.5 : window.scrollY > 500;
      setShow(pasada && !visible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [targetId, despuesDe]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed inset-x-4 bottom-4 z-40 lg:hidden"
        >
          <Link
            href={href}
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1d4e8a] to-[#2f6fbf] px-5 font-semibold text-white shadow-[0_10px_30px_rgba(15,37,71,0.45)] ring-2 ring-accent-gold/70"
          >
            💡 ¿Dudas? Aprende más aquí <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
