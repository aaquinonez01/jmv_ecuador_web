"use client";
// Momentos importantes: una línea del tiempo que se enciende al bajar,
// con «hace N años» para que la fecha se sienta cercana.

import { motion } from "framer-motion";

import type { Momento } from "@/lib/calendario-vivo";

export default function Momentos({ items, thisYear }: { items: Momento[]; thisYear: number }) {
  return (
    <section aria-labelledby="momentos-title">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-(--cat)">Viaja en el tiempo</p>
      <h2 id="momentos-title" className="font-display text-3xl font-semibold leading-tight text-fg sm:text-4xl">
        Momentos importantes 📍
      </h2>
      <ol className="relative mt-8 space-y-6 pl-2">
        {/* La línea */}
        <motion.span
          aria-hidden="true"
          className="absolute bottom-4 left-[2.15rem] top-4 w-1 origin-top rounded-full bg-gradient-to-b from-(--cat) to-accent-gold"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        {items.map((m, k) => {
          const y = /^\d{3,4}$/.test(m.cuando) ? Number(m.cuando) : null;
          const hace = y && y <= thisYear ? thisYear - y : null;
          return (
            <motion.li
              key={k}
              className="relative flex items-start gap-4"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.15 + k * 0.12 }}
            >
              <span className="relative z-10 grid h-[4.25rem] w-[4.25rem] shrink-0 place-items-center rounded-full border-4 border-page bg-(--cat) text-center font-display text-base font-bold leading-none text-white shadow-card-lg dark:text-[#0b1733]">
                {m.cuando || "★"}
              </span>
              <div className="min-w-0 flex-1 rounded-2xl border border-line bg-surface p-4 shadow-card">
                <p className="text-base leading-snug text-fg sm:text-lg">{m.texto}</p>
                {hace !== null && hace > 0 && <p className="mt-1 text-sm font-semibold text-(--cat)">hace {hace} años</p>}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
