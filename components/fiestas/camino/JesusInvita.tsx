"use client";

import { motion, useReducedMotion } from "framer-motion";

// Jesús que invita al camino: una silueta a contraluz del amanecer de Pascua, con la mano
// tendida hacia quien llega. Si el equipo sube su propia imagen en el admin, se usa esa.

export default function JesusInvita({ image, className = "" }: { image?: string | null; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <figure className={`relative mx-auto w-full ${className || "max-w-[300px]"}`}>
      {/* La invitación */}
      <motion.figcaption
        initial={reduce ? undefined : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 16 }}
        className="relative z-10 mx-auto mb-2 w-fit rounded-2xl bg-white px-4 py-2 text-center shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
        style={{ color: "#3d1d4f" }}
      >
        {/* Piquito del globo, hacia Jesús */}
        <span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-white" />
        <span className="block font-display text-xl font-semibold italic leading-tight">«Ven y sígueme»</span>
        <span className="block text-xs font-semibold opacity-70">Jesús · Mc 10,21</span>
      </motion.figcaption>
      {/* Resplandor detrás */}
      <div aria-hidden="true" className="absolute inset-x-0 top-[22%] mx-auto aspect-square w-[95%] rounded-full bg-[radial-gradient(circle,#ffe7a3_0%,#f5b83d99_35%,transparent_70%)] blur-sm" />
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="Jesús te invita a caminar con Él" className="relative mx-auto max-h-[380px] w-auto rounded-[2rem] object-contain" />
      ) : (
        <motion.svg
          viewBox="0 0 220 340"
          className="relative w-full"
          role="img"
          aria-label="Jesús, a contraluz del amanecer, tiende la mano para invitarte a caminar con Él"
          initial={reduce ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <defs>
            <radialGradient id="ji-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff6d6" />
              <stop offset="55%" stopColor="#ffd36e" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f5b83d" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ji-robe" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2a1233" />
              <stop offset="100%" stopColor="#170819" />
            </linearGradient>
            <linearGradient id="ji-rim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffd36e" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffe7a3" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffd36e" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Rayos suaves */}
          <g opacity="0.35" stroke="#ffe7a3" strokeWidth="2" strokeLinecap="round">
            {Array.from({ length: 14 }, (_, i) => {
              const a = (Math.PI * 2 * i) / 14;
              return (
                <line
                  key={i}
                  x1={Math.round((110 + Math.cos(a) * 52) * 10) / 10}
                  y1={Math.round((66 + Math.sin(a) * 52) * 10) / 10}
                  x2={Math.round((110 + Math.cos(a) * 86) * 10) / 10}
                  y2={Math.round((66 + Math.sin(a) * 86) * 10) / 10}
                />
              );
            })}
          </g>
          {/* Aureola */}
          <circle cx="110" cy="66" r="46" fill="url(#ji-halo)" />

          {/* Silueta a contraluz: túnica, manto cruzado, brazo tendido, cabello y barba */}
          <g stroke="url(#ji-rim)" strokeWidth="1.5" strokeLinejoin="round">
            {/* Túnica */}
            <path
              fill="#45214f"
              d="M84 106 C 88 96, 98 92, 110 92 C 122 92, 132 96, 136 106 C 146 150, 154 230, 162 318 L 58 318 C 66 230, 74 150, 84 106 Z"
            />
            {/* Brazo que se tiende hacia ti (manga y mano abierta) */}
            <path fill="#45214f" d="M130 104 C 148 110, 170 128, 188 148 L 180 160 C 164 148, 146 140, 132 136 Z" />
            <path
              fill="#2a1233"
              d="M182 146 C 188 142, 198 143, 204 148 C 207 151, 204 154, 199 153 C 203 157, 200 161, 195 160 C 191 163, 185 162, 181 158 C 178 154, 178 149, 182 146 Z"
            />
            {/* Manto: cae del hombro y cruza el cuerpo */}
            <path
              fill="url(#ji-robe)"
              d="M84 106 C 90 96, 100 93, 106 94 C 112 120, 124 150, 146 178 C 150 220, 154 270, 158 318 L 118 318 C 114 268, 108 230, 96 200 C 90 230, 82 270, 76 318 L 58 318 C 66 230, 74 150, 84 106 Z"
            />
            {/* Cuello */}
            <path fill="#2a1233" d="M104 82 L 116 82 L 118 96 L 102 96 Z" />
            {/* Cabello (detrás) */}
            <path
              fill="#1c0b24"
              d="M110 40 C 94 40, 90 54, 91 66 C 92 80, 88 92, 84 100 C 92 101, 98 96, 100 88 L 120 88 C 122 96, 128 101, 136 100 C 132 92, 128 80, 129 66 C 130 54, 126 40, 110 40 Z"
            />
            {/* Rostro */}
            <ellipse cx="110" cy="64" rx="12.5" ry="16" fill="#331540" />
            {/* Barba */}
            <path fill="#1c0b24" d="M98 66 C 100 80, 104 88, 110 90 C 116 88, 120 80, 122 66 C 118 74, 102 74, 98 66 Z" />
          </g>
          {/* Pliegues de luz */}
          <g fill="none" stroke="#ffd36e" strokeOpacity="0.3" strokeWidth="1.3" strokeLinecap="round">
            <path d="M126 200 C 132 240, 138 280, 142 316" />
            <path d="M84 230 C 82 260, 80 290, 78 316" />
            <path d="M108 100 C 116 128, 128 152, 144 174" />
          </g>
          {/* El camino que empieza a sus pies */}
          <path d="M60 318 C 90 326, 130 326, 160 318 L 200 340 L 20 340 Z" fill="#f5c867" opacity="0.35" />
        </motion.svg>
      )}

    </figure>
  );
}
