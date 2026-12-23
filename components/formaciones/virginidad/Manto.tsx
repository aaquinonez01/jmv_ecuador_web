"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ESTRELLAS } from "./contenido";

// Ícono de María con el manto (maphorion) y las tres estrellas de la virginidad perpetua:
// en la frente y en los dos hombros. SVG 300×380; las estrellas encendidas brillan.

export const W = 300;
export const H = 380;

const estrella8 = (cx: number, cy: number, r: number) =>
  Array.from({ length: 16 }, (_, i) => {
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.42;
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

export function MantoArte({ lit, glow = false }: { lit?: Set<string>; glow?: boolean }) {
  const id = useId().replace(/:/g, "");
  const on = (k: string) => glow || lit?.has(k);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Ícono de María con tres estrellas en el manto">
      <defs>
        <linearGradient id={`${id}-oro`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7dc8a" />
          <stop offset="55%" stopColor="#d9a63a" />
          <stop offset="100%" stopColor="#a8741c" />
        </linearGradient>
        <radialGradient id={`${id}-brillo`}>
          <stop offset="0%" stopColor="#fff6d6" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff6d6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-manto`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a2333" />
          <stop offset="100%" stopColor="#5a1220" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="292" height="372" rx="18" fill="#5a1220" />
      <rect x="12" y="12" width="276" height="356" rx="12" fill={`url(#${id}-oro)`} />
      {/* Aureola */}
      <circle cx="150" cy="138" r="88" fill="#f3cf6e" stroke="#a8741c" strokeWidth="2" />
      <circle cx="150" cy="138" r="80" fill="none" stroke="#c9912a" strokeWidth="1" strokeDasharray="2 5" />
      {/* Túnica azul */}
      <path d="M124,214 Q150,240 176,214 L184,368 L116,368 Z" fill="#1d4e8a" />
      {/* Manto */}
      <path
        d="M150,48 C98,48 76,98 76,148 L68,228 C46,258 26,300 20,368 L280,368 C274,300 254,258 232,228 L224,148 C224,98 202,48 150,48 Z M150,84 C121,84 108,110 108,142 C108,172 124,204 150,210 C176,204 192,172 192,142 C192,110 179,84 150,84 Z M128,218 Q150,244 172,218 L180,368 L120,368 Z"
        fill={`url(#${id}-manto)`}
        fillRule="evenodd"
      />
      {/* Borde dorado del manto */}
      <path d="M150,84 C121,84 108,110 108,142 C108,172 124,204 150,210 C176,204 192,172 192,142 C192,110 179,84 150,84 Z" fill="none" stroke="#e8b84a" strokeWidth="4" />
      <path d="M68,228 C46,258 26,300 20,368 M232,228 C254,258 274,300 280,368" fill="none" stroke="#e8b84a" strokeWidth="3" />
      {/* Toca azul y rostro */}
      <path d="M150,92 C126,92 116,114 116,142 C116,168 128,196 150,200 C172,196 184,168 184,142 C184,114 174,92 150,92 Z" fill="#1d4e8a" />
      <ellipse cx="150" cy="148" rx="27" ry="34" fill="#f1cfae" />
      <path d="M137,142 q5,-3 10,0 M153,142 q5,-3 10,0" stroke="#5a3418" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M150,146 L148,160 Q150,162 152,161" stroke="#b5835f" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M144,168 q6,3 12,0" stroke="#a5524a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Manos en oración */}
      <path d="M142,300 Q150,262 158,300 Q150,312 142,300 Z" fill="#f1cfae" stroke="#c99b77" />
      {/* Letras ΜΡ ΘΥ */}
      <text x="36" y="48" fontFamily="Georgia, serif" fontWeight="700" fontSize="22" fill="#8a2333">
        ΜΡ
      </text>
      <text x="226" y="48" fontFamily="Georgia, serif" fontWeight="700" fontSize="22" fill="#8a2333">
        ΘΥ
      </text>
      {/* Las tres estrellas */}
      {ESTRELLAS.map((e) => (
        <g key={e.id}>
          {on(e.id) && <circle cx={e.x} cy={e.y} r="30" fill={`url(#${id}-brillo)`} />}
          <polygon points={estrella8(e.x, e.y, on(e.id) ? 15 : 12)} fill={on(e.id) ? "#fff1b8" : "#e8b84a"} stroke="#a8741c" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

/** El ícono con las estrellas para tocar */
export default function Manto({ found, active, onTap }: { found: Set<string>; active: string | null; onTap: (id: string) => void }) {
  return (
    <div className="relative mx-auto aspect-[300/380] w-full max-w-[320px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]">
      <MantoArte lit={found} />
      {ESTRELLAS.map((e, i) => {
        const done = found.has(e.id);
        const on = active === e.id;
        return (
          <motion.button
            key={e.id}
            type="button"
            onClick={() => onTap(e.id)}
            aria-label={`Descubrir: ${e.titulo}`}
            aria-pressed={on}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 300, damping: 18 }}
            className="absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            style={{ left: `${(e.x / W) * 100}%`, top: `${(e.y / H) * 100}%` }}
          >
            {!done && <span className="absolute inset-2 animate-ping rounded-full bg-white/60" />}
            {done && (
              <span className={`absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-white ${on ? "bg-[#1d4e8a]" : "bg-[#2fa36b]"}`}>
                <Check className="h-3 w-3 text-white" strokeWidth={3} aria-hidden="true" />
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
