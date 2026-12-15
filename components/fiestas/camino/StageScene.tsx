"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Stage } from "@/lib/fiestas/camino";

// Ilustración de cada zona del camino (cabecera de cada día). Siluetas sobre un cielo
// con los colores de la zona, con algo de movimiento suave. Una escena por zona:
// Ceniza (brasero y humo), Desierto (dunas y huellas), Monte (la luz de la
// Transfiguración), Pozo, Luz (la lámpara), Betania (olivos y el sepulcro abierto)
// y Jerusalén (murallas, puerta y palmas).

const INK = "#1c0b24";
const INK2 = "#2f1538";

export default function StageScene({ stage, className = "" }: { stage: Stage; className?: string }) {
  const reduce = useReducedMotion();
  const id = `sky-${stage.id}`;
  const float = (d = 0) =>
    reduce ? {} : { animate: { y: [0, -4, 0], opacity: [0.7, 1, 0.7] }, transition: { duration: 5, delay: d, repeat: Infinity, ease: "easeInOut" as const } };

  return (
    <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label={`${stage.name}: ${stage.motto}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stage.to} />
          <stop offset="100%" stopColor={stage.from} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6d6" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#ffd36e" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffd36e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="170" fill={`url(#${id})`} />
      {/* Estrellitas / polvo de luz */}
      {[30, 90, 150, 240, 310, 370].map((x, i) => (
        <motion.circle key={x} cx={x} cy={18 + (i % 3) * 14} r={1.4} fill="#fff" opacity={0.6} {...float(i * 0.6)} />
      ))}
      {SCENES[stage.id]?.(id, float) ?? SCENES.desierto(id, float)}
    </svg>
  );
}

type Float = (d?: number) => object;

const SCENES: Record<string, (id: string, float: Float) => React.ReactNode> = {
  ceniza: (id, float) => (
    <>
      <circle cx="200" cy="96" r="70" fill={`url(#${id}-glow)`} opacity="0.55" />
      {/* Humo que sube */}
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M${190 + i * 10} 104 C ${170 + i * 14} 80, ${225 - i * 8} 62, ${196 + i * 6} 30`}
          fill="none"
          stroke="#e9e4f0"
          strokeOpacity="0.35"
          strokeWidth="3"
          strokeLinecap="round"
          {...float(i)}
        />
      ))}
      {/* Brasero con brasas */}
      <path d="M160 112 L240 112 L228 138 L172 138 Z" fill={INK} />
      <rect x="194" y="138" width="12" height="16" fill={INK} />
      <rect x="176" y="152" width="48" height="6" rx="2" fill={INK} />
      <ellipse cx="200" cy="111" rx="36" ry="6" fill="#ff8a3d" opacity="0.9" />
      <motion.ellipse cx="200" cy="108" rx="22" ry="5" fill="#ffd36e" {...float(0.3)} />
      {/* La cruz de ceniza */}
      <g opacity="0.55" fill="#cfc8d6">
        <rect x="318" y="56" width="8" height="40" rx="3" />
        <rect x="306" y="68" width="32" height="8" rx="3" />
      </g>
      <path d="M0 158 C 80 148, 160 162, 240 154 S 360 150, 400 156 V170 H0Z" fill={INK2} />
    </>
  ),
  desierto: (id, float) => (
    <>
      <circle cx="300" cy="66" r="46" fill={`url(#${id}-glow)`} />
      <circle cx="300" cy="66" r="18" fill="#fff3c4" opacity="0.9" />
      <path d="M0 120 C 70 98, 140 104, 210 118 S 330 100, 400 112 V170 H0Z" fill="#a8672f" opacity="0.55" />
      <path d="M0 140 C 90 120, 180 136, 260 128 S 360 124, 400 134 V170 H0Z" fill="#7a4520" opacity="0.8" />
      {/* Huellas que van hacia el horizonte */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={120 + i * 22 + (i % 2) * 6} cy={162 - i * 5} rx={3.2 - i * 0.3} ry={1.8 - i * 0.15} fill={INK} opacity={0.6 - i * 0.07} />
      ))}
      {/* Alguien que camina */}
      <motion.g transform="translate(262 112)" fill={INK} {...float(0.4)}>
        <circle cx="0" cy="-14" r="4" />
        <path d="M-5 -9 L5 -9 L7 8 L-7 8 Z" />
        <rect x="8" y="-14" width="2" height="24" rx="1" />
      </motion.g>
      <path d="M0 156 C 100 146, 200 160, 300 150 S 380 152, 400 150 V170 H0Z" fill={INK2} />
    </>
  ),
  monte: (id, float) => (
    <>
      {/* La luz de la Transfiguración sobre la cima */}
      <circle cx="200" cy="44" r="60" fill={`url(#${id}-glow)`} />
      {Array.from({ length: 9 }, (_, i) => {
        const a = Math.PI + (Math.PI * (i + 1)) / 10;
        return (
          <motion.line
            key={i}
            x1="200"
            y1="44"
            x2={Math.round(200 + Math.cos(a) * 110)}
            y2={Math.round(44 + Math.sin(a) * -60)}
            stroke="#fff6d6"
            strokeOpacity="0.4"
            strokeWidth="2"
            {...float(i * 0.3)}
          />
        );
      })}
      <path d="M40 150 L130 80 L170 108 L200 62 L250 112 L290 90 L380 150 Z" fill="#3b4f7a" opacity="0.6" />
      <path d="M0 160 L90 110 L140 130 L200 70 L260 128 L320 104 L400 160 Z" fill={INK} />
      <path d="M200 70 L188 84 L196 82 L200 90 L206 82 L214 86 Z" fill="#f4f6ff" opacity="0.9" />
      <motion.ellipse cx="110" cy="60" rx="34" ry="8" fill="#fff" opacity="0.25" {...float(1)} />
      <motion.ellipse cx="300" cy="50" rx="28" ry="7" fill="#fff" opacity="0.2" {...float(2)} />
    </>
  ),
  pozo: (id, float) => (
    <>
      <circle cx="80" cy="50" r="40" fill={`url(#${id}-glow)`} />
      {/* Palmera */}
      <g fill={INK}>
        <path d="M318 154 C 314 120, 318 96, 326 74 L330 76 C 324 98, 322 120, 326 154 Z" />
        <path d="M328 74 C 306 64, 286 70, 276 82 C 296 74, 312 76, 328 78 Z" />
        <path d="M328 74 C 348 60, 368 64, 380 76 C 360 70, 344 74, 330 78 Z" />
        <path d="M328 74 C 320 54, 306 48, 294 50 C 310 56, 320 64, 328 76 Z" />
        <path d="M328 74 C 340 54, 354 50, 366 54 C 350 58, 338 66, 330 76 Z" />
      </g>
      {/* El pozo de piedra */}
      <rect x="150" y="108" width="100" height="44" rx="6" fill={INK} />
      <ellipse cx="200" cy="108" rx="50" ry="10" fill={INK2} />
      <ellipse cx="200" cy="108" rx="38" ry="6" fill="#5fc0d4" opacity="0.8" />
      <motion.ellipse cx="200" cy="108" rx="20" ry="3" fill="none" stroke="#e9fbff" strokeWidth="1.5" {...float(0.2)} />
      <rect x="158" y="62" width="6" height="48" fill={INK} />
      <rect x="236" y="62" width="6" height="48" fill={INK} />
      <rect x="152" y="58" width="96" height="7" rx="3" fill={INK} />
      {/* Cántaro */}
      <path d="M262 150 C 254 140, 256 126, 266 122 L276 122 C 286 126, 288 140, 280 150 Z" fill={INK2} />
      <path d="M0 156 C 100 148, 200 160, 300 152 S 380 154, 400 152 V170 H0Z" fill={INK2} />
    </>
  ),
  luz: (id, float) => (
    <>
      <circle cx="200" cy="80" r="86" fill={`url(#${id}-glow)`} />
      {/* La lámpara de aceite */}
      <path d="M150 128 C 150 112, 176 104, 206 106 C 236 108, 254 118, 262 122 L246 128 C 230 138, 170 140, 150 128 Z" fill={INK} />
      <path d="M144 124 C 132 120, 128 110, 136 104" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <rect x="182" y="136" width="36" height="8" rx="3" fill={INK} />
      <motion.path
        d="M262 118 C 256 100, 266 86, 270 76 C 276 88, 284 100, 276 118 Z"
        fill="#ffd36e"
        {...(float(0) as object)}
      />
      <path d="M266 116 C 264 106, 268 98, 270 92 C 273 100, 276 106, 274 116 Z" fill="#fff6d6" />
      {/* Ojos que se abren (el ciego que ve) */}
      <g fill="none" stroke="#fff3c4" strokeOpacity="0.5" strokeWidth="2">
        <path d="M60 70 C 76 58, 96 58, 112 70 C 96 82, 76 82, 60 70 Z" />
        <circle cx="86" cy="70" r="6" fill="#fff3c4" fillOpacity="0.5" />
      </g>
      <path d="M0 158 C 100 150, 200 162, 300 154 S 380 156, 400 154 V170 H0Z" fill={INK2} />
    </>
  ),
  betania: (id, float) => (
    <>
      <circle cx="300" cy="96" r="54" fill={`url(#${id}-glow)`} />
      {/* El sepulcro abierto, con luz que sale */}
      <path d="M250 150 C 250 112, 270 92, 300 92 C 330 92, 350 112, 350 150 Z" fill={INK} />
      <motion.path d="M276 150 C 276 126, 286 112, 300 112 C 314 112, 324 126, 324 150 Z" fill="#fff3c4" opacity="0.85" {...float(0.5)} />
      <circle cx="362" cy="140" r="20" fill={INK2} />
      {/* Olivos y la casa de Betania */}
      <g fill={INK}>
        <rect x="58" y="112" width="6" height="40" />
        <ellipse cx="61" cy="104" rx="28" ry="18" />
        <rect x="140" y="118" width="5" height="34" />
        <ellipse cx="142" cy="110" rx="22" ry="14" />
        <rect x="170" y="116" width="54" height="36" />
        <path d="M164 118 L197 98 L230 118 Z" />
      </g>
      <rect x="190" y="132" width="12" height="20" fill="#ffd36e" opacity="0.7" />
      <path d="M0 156 C 100 148, 200 160, 300 152 S 380 154, 400 152 V170 H0Z" fill={INK2} />
    </>
  ),
  jerusalen: (id, float) => (
    <>
      <circle cx="200" cy="70" r="70" fill={`url(#${id}-glow)`} />
      {/* Murallas, puerta y cúpulas */}
      <g fill={INK}>
        <path d="M40 150 V100 H60 V92 H70 V100 H90 V92 H100 V100 H120 V150 Z" />
        <path d="M280 150 V100 H300 V92 H310 V100 H330 V92 H340 V100 H360 V150 Z" />
        <rect x="120" y="108" width="160" height="42" />
        <path d="M168 150 V118 C 168 100, 232 100, 232 118 V150 Z" fill={INK2} />
        <path d="M150 108 C 150 84, 190 84, 190 108 Z" />
        <path d="M210 108 C 210 76, 262 76, 262 108 Z" />
        <rect x="234" y="66" width="4" height="12" />
      </g>
      <motion.path d="M176 150 V122 C 176 110, 224 110, 224 122 V150 Z" fill="#ffd36e" opacity="0.6" {...float(0.2)} />
      {/* Palmas */}
      {[24, 376].map((x, i) => (
        <motion.g key={x} transform={`translate(${x} 150) scale(${i ? -1 : 1} 1)`} fill="#3f8f4f" {...float(i)}>
          <path d="M0 0 C 4 -30, 14 -50, 30 -62 C 20 -44, 12 -24, 6 0 Z" />
          <path d="M14 -44 L 30 -50 M12 -34 L 28 -38" stroke="#2f7d4a" strokeWidth="3" />
        </motion.g>
      ))}
      <path d="M0 156 C 100 148, 200 160, 300 152 S 380 154, 400 152 V170 H0Z" fill={INK2} />
    </>
  ),
};
