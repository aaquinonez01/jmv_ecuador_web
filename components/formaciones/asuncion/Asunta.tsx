"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SENALES } from "./contenido";

// María asunta al cielo como «la mujer vestida de sol» (Ap 12,1): corona de doce estrellas,
// el sol detrás, la luna bajo sus pies y las nubes. SVG 300×380; cada detalle se enciende.

export const W = 300;
export const H = 380;

/** Redondea a un decimal: así el servidor y el navegador dibujan exactamente lo mismo */
const r1 = (n: number) => Math.round(n * 10) / 10;

const estrella5 = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

/** Las doce estrellas, en arco sobre la cabeza */
const CORONA = Array.from({ length: 12 }, (_, i) => {
  const a = Math.PI + (Math.PI / 11) * i;
  return { x: r1(150 + 44 * Math.cos(a)), y: r1(104 + 46 * Math.sin(a)) };
});

function Nube({ cx, cy, s = 1, fill }: { cx: number; cy: number; s?: number; fill: string }) {
  return (
    <g fill={fill}>
      <ellipse cx={cx} cy={cy + 6 * s} rx={30 * s} ry={11 * s} />
      <circle cx={cx - 14 * s} cy={cy} r={12 * s} />
      <circle cx={cx + 2 * s} cy={cy - 6 * s} r={15 * s} />
      <circle cx={cx + 17 * s} cy={cy + 1 * s} r={11 * s} />
    </g>
  );
}

export function AsuntaArte({ lit, glow = false }: { lit?: Set<string>; glow?: boolean }) {
  const id = useId().replace(/:/g, "");
  const on = (k: string) => glow || !!lit?.has(k);
  const nubeFill = on("nubes") ? "#ffffff" : "#dfe8f5";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="María asunta al cielo, vestida de sol, con la luna bajo sus pies y una corona de doce estrellas">
      <defs>
        <linearGradient id={`${id}-cielo`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f2547" />
          <stop offset="60%" stopColor="#1d4e8a" />
          <stop offset="100%" stopColor="#8fb6e6" />
        </linearGradient>
        <radialGradient id={`${id}-sol`} cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#fff6d6" />
          <stop offset="45%" stopColor="#ffd36e" />
          <stop offset="100%" stopColor="#f0a81f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-brillo`}>
          <stop offset="0%" stopColor="#fff6d6" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff6d6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-manto`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f78c4" />
          <stop offset="100%" stopColor="#163d70" />
        </linearGradient>
        <linearGradient id={`${id}-oro`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7dc8a" />
          <stop offset="55%" stopColor="#d9a63a" />
          <stop offset="100%" stopColor="#a8741c" />
        </linearGradient>
        <clipPath id={`${id}-marco`}>
          <rect x="12" y="12" width="276" height="356" rx="12" />
        </clipPath>
      </defs>
      <rect x="4" y="4" width="292" height="372" rx="18" fill={`url(#${id}-oro)`} />
      <g clipPath={`url(#${id}-marco)`}>
        <rect x="12" y="12" width="276" height="356" fill={`url(#${id}-cielo)`} />
        {/* El sol: rayos y resplandor detrás de María */}
        <g opacity={on("sol") ? 1 : 0.55}>
          {Array.from({ length: 28 }, (_, i) => {
            const a = ((Math.PI * 2) / 28) * i;
            const ra = 70;
            const rb = i % 2 === 0 ? 210 : 160;
            return (
              <line
                key={i}
                x1={r1(150 + ra * Math.cos(a))}
                y1={r1(185 + ra * 1.25 * Math.sin(a))}
                x2={r1(150 + rb * Math.cos(a))}
                y2={r1(185 + rb * 1.25 * Math.sin(a))}
                stroke="#ffd36e"
                strokeOpacity={i % 2 === 0 ? 0.55 : 0.3}
                strokeWidth={i % 2 === 0 ? 5 : 3}
                strokeLinecap="round"
              />
            );
          })}
          <ellipse cx="150" cy="185" rx="96" ry="140" fill={`url(#${id}-sol)`} />
        </g>
        {/* Nubes */}
        {on("nubes") && <circle cx="64" cy="272" r="46" fill={`url(#${id}-brillo)`} opacity="0.6" />}
        <Nube cx={60} cy={268} s={1.15} fill={nubeFill} />
        <Nube cx={244} cy={286} s={1} fill={nubeFill} />
        <Nube cx={40} cy={352} s={1.4} fill={nubeFill} />
        <Nube cx={262} cy={352} s={1.4} fill={nubeFill} />
        <Nube cx={150} cy={360} s={1.6} fill={nubeFill} />
      </g>
      {/* Túnica */}
      <path d="M134,138 Q150,150 166,138 L174,300 Q150,308 126,300 Z" fill="#fbeff1" />
      <path d="M140,182 Q150,186 160,182" stroke="#d9a63a" strokeWidth="2.5" fill="none" />
      {/* Manto azul con los brazos abiertos */}
      <path
        d="M150,80 C128,80 120,100 120,120 L104,150 L84,200 Q94,208 106,200 L114,172 L110,304 Q118,310 128,304 L136,150 Q150,160 164,150 L172,304 Q182,310 190,304 L186,172 L194,200 Q206,208 216,200 L196,150 L180,120 C180,100 172,80 150,80 Z"
        fill={`url(#${id}-manto)`}
      />
      <path d="M114,172 L110,304 M186,172 L190,304" stroke="#ffd36e" strokeWidth="2.5" fill="none" />
      {/* Velo y rostro, mirando al cielo */}
      <path d="M150,90 C135,90 129,103 129,117 C129,132 138,141 150,143 C162,141 171,132 171,117 C171,103 165,90 150,90 Z" fill="#ffffff" />
      <ellipse cx="150" cy="117" rx="14.5" ry="18" fill="#f1cfae" />
      <path d="M141,112 q4,-4 8,0 M151,112 q4,-4 8,0" stroke="#5a3418" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M146,126 q4,3 8,0" stroke="#a5524a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Manos abiertas */}
      <ellipse cx="90" cy="202" rx="7" ry="9" fill="#f1cfae" />
      <ellipse cx="210" cy="202" rx="7" ry="9" fill="#f1cfae" />
      {/* La luna bajo sus pies */}
      {on("luna") && <ellipse cx="150" cy="318" rx="56" ry="22" fill={`url(#${id}-brillo)`} />}
      <path d="M108,306 Q150,346 192,306 Q150,326 108,306 Z" fill={on("luna") ? "#fff1b8" : "#e8d9a8"} stroke="#a8741c" strokeWidth="1.2" />
      {/* La corona de doce estrellas */}
      {on("corona") && <ellipse cx="150" cy="76" rx="58" ry="30" fill={`url(#${id}-brillo)`} opacity="0.8" />}
      {CORONA.map((p, i) => (
        <polygon key={i} points={estrella5(p.x, p.y, on("corona") ? 7.5 : 6)} fill={on("corona") ? "#fff1b8" : "#e8b84a"} stroke="#a8741c" strokeWidth="0.8" />
      ))}
      {/* Letras ΜΡ ΘΥ */}
      <text x="26" y="44" fontFamily="Georgia, serif" fontWeight="700" fontSize="20" fill="#ffd36e">
        ΜΡ
      </text>
      <text x="246" y="44" fontFamily="Georgia, serif" fontWeight="700" fontSize="20" fill="#ffd36e">
        ΘΥ
      </text>
    </svg>
  );
}

/** El ícono con los cuatro detalles para tocar */
export default function Asunta({ found, active, onTap }: { found: Set<string>; active: string | null; onTap: (id: string) => void }) {
  return (
    <div className="relative mx-auto aspect-[300/380] w-full max-w-[320px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]">
      <AsuntaArte lit={found} />
      {SENALES.map((e, i) => {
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
