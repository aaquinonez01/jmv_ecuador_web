"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ICONO } from "./contenido";

// Ícono de la Theotokos (tipo Hodegetria: María sostiene al Niño y lo señala), dibujado
// a mano en SVG. Los puntos que se pueden tocar están en `ICONO` (coordenadas del viewBox 300×380).

const W = 300;
const H = 380;

function Estrella({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.38 : r;
    return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill="#ffd36e" stroke="#9a6504" strokeWidth={0.6} />;
}

/** Errores que se pueden esconder en el ícono (juego «Encuentra los errores») */
export type ErrorIcono = "thea" | "cruz" | "mano" | "rollo" | "estrellas";

export function IconoArte({ glow = false, nino = 1, err }: { glow?: boolean; nino?: number; err?: ReadonlySet<ErrorIcono> }) {
  const e = (k: ErrorIcono) => !!err?.has(k);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Ícono de María, Madre de Dios, con el Niño Jesús">
      <defs>
        <linearGradient id="th-oro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6d77c" />
          <stop offset="0.5" stopColor="#d9a63a" />
          <stop offset="1" stopColor="#b9821f" />
        </linearGradient>
        <radialGradient id="th-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.7" stopColor="#ffe9a8" />
          <stop offset="1" stopColor="#e2b04a" />
        </radialGradient>
        <linearGradient id="th-manto" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e2a35" />
          <stop offset="1" stopColor="#5a1520" />
        </linearGradient>
        <linearGradient id="th-nino" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2c25a" />
          <stop offset="1" stopColor="#c97f1c" />
        </linearGradient>
        <radialGradient id="th-luz" cx="0.68" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6d6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Tabla dorada con borde */}
      <rect x="4" y="4" width={W - 8} height={H - 8} rx="18" fill="#6b1d24" />
      <rect x="14" y="14" width={W - 28} height={H - 28} rx="12" fill="url(#th-oro)" />
      <rect x="14" y="14" width={W - 28} height={H - 28} rx="12" fill="none" stroke="#fff3c4" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* Letras griegas */}
      {e("thea") ? (
        <text x="48" y="66" textAnchor="middle" fontFamily="Georgia, serif" fontSize="22" fontWeight="700" fill="#8e1f2b">ΘΕΑ</text>
      ) : (
        <>
          <text x="48" y="66" textAnchor="middle" fontFamily="Georgia, serif" fontSize="22" fontWeight="700" fill="#8e1f2b">ΜΡ</text>
          <text x="236" y="66" textAnchor="middle" fontFamily="Georgia, serif" fontSize="22" fontWeight="700" fill="#8e1f2b">ΘΥ</text>
        </>
      )}
      <text x="262" y="142" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15" fontWeight="700" fill="#8e1f2b">IC</text>
      <text x="262" y="160" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15" fontWeight="700" fill="#8e1f2b">XC</text>

      {/* Aureola de María */}
      <circle cx="140" cy="112" r="64" fill="url(#th-halo)" stroke="#9a6504" strokeWidth="1.2" />

      {/* Manto (maforio) */}
      <path
        d="M140 46 C 96 46 78 84 78 126 C 78 160 66 200 52 250 C 40 296 38 336 40 366 L 262 366 C 262 330 250 290 236 262 C 222 232 206 196 200 160 C 196 128 200 98 190 76 C 180 56 162 46 140 46 Z"
        fill="url(#th-manto)"
      />
      {/* Borde dorado del manto alrededor del rostro */}
      <path d="M140 58 C 108 58 96 88 98 122 C 100 150 110 172 140 176 C 170 172 180 150 182 122 C 184 88 172 58 140 58 Z" fill="none" stroke="#e8b54d" strokeWidth="3" />
      {/* Toca azul */}
      <path d="M140 64 C 114 64 104 90 106 118 L 174 118 C 176 90 166 64 140 64 Z" fill="#1d4e8a" />
      {/* Rostro de María */}
      <ellipse cx="140" cy="128" rx="27" ry="34" fill="#e7bf95" />
      <path d="M126 120 q6 -4 11 0 M143 120 q6 -4 11 0" stroke="#5a3a22" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="131.5" cy="125" rx="3.2" ry="2" fill="#3a2414" />
      <ellipse cx="148.5" cy="125" rx="3.2" ry="2" fill="#3a2414" />
      <path d="M140 126 L 137 142 L 142 142" stroke="#a67650" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M134 150 q6 3 12 0" stroke="#9b3b37" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Estrellas del manto: frente y hombro */}
      {!e("estrellas") && (
        <>
          <Estrella x={140} y={78} />
          <Estrella x={92} y={196} />
        </>
      )}

      {/* Mano de María que señala al Niño */}
      <g opacity={e("mano") ? 0 : 1}>
        <path d="M96 300 C 104 280 120 270 138 268 L 160 262 C 166 261 168 268 162 271 L 146 278 L 150 282 C 156 284 154 291 148 290 L 128 300 C 114 308 100 310 96 300 Z" fill="#e7bf95" stroke="#a67650" strokeWidth="1" />
      </g>

      {/* Niño Jesús */}
      <motion.g initial={false} animate={{ opacity: nino }}>
        {glow && <circle cx="205" cy="230" r="90" fill="url(#th-luz)" />}
        {/* Aureola con cruz */}
        <circle cx="205" cy="176" r="32" fill="url(#th-halo)" stroke="#9a6504" strokeWidth="1.2" />
        {!e("cruz") && (
          <>
            <path d="M205 144 L 205 160 M205 192 L 205 208 M173 176 L 189 176 M221 176 L 237 176" stroke="#b4232f" strokeWidth="5" strokeLinecap="round" />
            <text x="190" y="158" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fontWeight="700" fill="#8e1f2b">Ο</text>
            <text x="222" y="158" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fontWeight="700" fill="#8e1f2b">Ω</text>
            <text x="225" y="198" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fontWeight="700" fill="#8e1f2b">Ν</text>
          </>
        )}
        {/* Rostro del Niño */}
        <ellipse cx="205" cy="180" rx="16" ry="19" fill="#e7bf95" />
        <path d="M193 170 q12 -10 24 0" stroke="#6b4423" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="199" cy="180" rx="2" ry="1.4" fill="#3a2414" />
        <ellipse cx="211" cy="180" rx="2" ry="1.4" fill="#3a2414" />
        <path d="M201 190 q4 2 8 0" stroke="#9b3b37" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        {/* Túnica dorada */}
        <path d="M184 200 C 172 214 168 240 170 270 C 172 292 186 304 206 304 C 226 304 240 292 242 268 C 244 240 236 214 224 200 C 214 194 196 194 184 200 Z" fill="url(#th-nino)" stroke="#8a5a12" strokeWidth="1" />
        <path d="M190 210 L 222 290 M220 208 L 200 300" stroke="#fff2c4" strokeOpacity="0.55" strokeWidth="1.4" />
        {/* Mano que bendice */}
        <path d="M176 226 C 170 222 170 214 176 212 C 180 210 184 214 184 220 L 186 232 C 186 238 178 236 176 226 Z" fill="#e7bf95" stroke="#a67650" strokeWidth="1" />
        {/* Rollo de la Palabra */}
        {!e("rollo") && <rect x="224" y="262" width="26" height="12" rx="6" fill="#fbf3dc" stroke="#a67650" strokeWidth="1" transform="rotate(-24 237 268)" />}
      </motion.g>
    </svg>
  );
}

/** El ícono con sus puntos para tocar */
export default function Icono({
  found,
  active,
  onTap,
}: {
  found: Set<string>;
  active: string | null;
  onTap: (id: string) => void;
}) {
  return (
    <div className="relative mx-auto aspect-[300/380] w-full max-w-[340px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]">
      <IconoArte glow={found.has("aureola")} />
      {ICONO.map((p, i) => {
        const done = found.has(p.id);
        const on = active === p.id;
        return (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => onTap(p.id)}
            aria-label={`Descubrir: ${p.titulo}`}
            aria-pressed={on}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 + i * 0.12, type: "spring", stiffness: 300, damping: 18 }}
            className="absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
          >
            {!done && <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />}
            <span
              className={`relative grid h-7 w-7 place-items-center rounded-full border-2 text-xs font-bold shadow-lg transition ${
                on
                  ? "scale-110 border-white bg-[#1d4e8a] text-white"
                  : done
                    ? "border-white bg-[#2fa36b] text-white"
                    : "border-[#1d4e8a] bg-white text-[#1d4e8a]"
              }`}
            >
              {done ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : "?"}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
