"use client";

import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { MEDALLA } from "./contenido";

// La Medalla Milagrosa dibujada a mano (SVG 300×380): anverso pintado con la Virgen sobre
// el globo y la serpiente, y reverso grabado con la M, la cruz, los dos corazones y las
// doce estrellas. Los puntos se ubican en coordenadas de ese viewBox.

export const W = 300;
export const H = 380;

// Punto de la elipse de la medalla en el ángulo `deg` (0 = arriba, sentido horario)
const elipse = (deg: number, rx: number, ry: number) => {
  const t = (deg * Math.PI) / 180;
  return [150 + rx * Math.sin(t), 190 - ry * Math.cos(t)] as const;
};

const estrella = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

const corazon = (cx: number, cy: number, s: number) =>
  `M${cx},${cy + s * 0.9} C${cx - s * 1.4},${cy - s * 0.1} ${cx - s * 0.8},${cy - s * 1.1} ${cx},${cy - s * 0.45} C${cx + s * 0.8},${cy - s * 1.1} ${cx + s * 1.4},${cy - s * 0.1} ${cx},${cy + s * 0.9} Z`;

function Borde({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-oro`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff1b8" />
          <stop offset="45%" stopColor="#e0b04a" />
          <stop offset="100%" stopColor="#a8741c" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="190" rx="146" ry="186" fill={`url(#${id}-oro)`} />
      <ellipse cx="150" cy="190" rx="140" ry="180" fill="none" stroke="#8a5d14" strokeOpacity="0.5" strokeWidth="1.5" />
    </>
  );
}

export function MedallaArte({ cara = "anverso", glow = false }: { cara?: "anverso" | "reverso"; glow?: boolean }) {
  const id = useId().replace(/:/g, "");
  const [x0, y0] = elipse(-145, 126, 166);
  const [x1, y1] = elipse(145, 126, 166);

  if (cara === "reverso") {
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Reverso de la Medalla Milagrosa: la M con la cruz, dos corazones y doce estrellas">
        <Borde id={id} />
        <ellipse cx="150" cy="190" rx="120" ry="160" fill="#f3d27a" stroke="#8a5d14" strokeOpacity="0.4" />
        {Array.from({ length: 12 }, (_, k) => {
          const [sx, sy] = elipse(k * 30, 122, 162);
          return <polygon key={k} points={estrella(sx, sy, 10)} fill="#7a5512" />;
        })}
        {/* Cruz sobre la barra */}
        <g stroke="#6b4a0f" strokeWidth="7" strokeLinecap="round">
          <line x1="150" y1="64" x2="150" y2="150" />
          <line x1="130" y1="88" x2="170" y2="88" />
          <line x1="104" y1="150" x2="196" y2="150" />
        </g>
        {/* La M */}
        <text x="150" y="238" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="112" fill="#6b4a0f">
          M
        </text>
        {/* Corazón de Jesús con espinas y cruz */}
        <path d={corazon(112, 286, 22)} fill="#b8322f" stroke="#6b1a18" strokeWidth="2" />
        <ellipse cx="112" cy="284" rx="24" ry="9" fill="none" stroke="#3f5f1f" strokeWidth="3" strokeDasharray="3 3" />
        <path d="M112,262 q-6,-8 0,-16 q6,8 0,16" fill="#ff9a3c" />
        <line x1="112" y1="236" x2="112" y2="250" stroke="#6b4a0f" strokeWidth="3" />
        <line x1="106" y1="241" x2="118" y2="241" stroke="#6b4a0f" strokeWidth="3" />
        {/* Corazón de María atravesado por la espada */}
        <path d={corazon(188, 286, 22)} fill="#d4505a" stroke="#6b1a18" strokeWidth="2" />
        <path d="M188,262 q-6,-8 0,-16 q6,8 0,16" fill="#ff9a3c" />
        <line x1="164" y1="258" x2="214" y2="316" stroke="#c9ccd3" strokeWidth="4" strokeLinecap="round" />
        <line x1="166" y1="268" x2="176" y2="256" stroke="#6b4a0f" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Anverso de la Medalla Milagrosa: la Virgen sobre el mundo, pisando la serpiente">
      <Borde id={id} />
      <defs>
        <radialGradient id={`${id}-cielo`} cx="50%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#cfe3fb" />
          <stop offset="100%" stopColor="#8fb6e6" />
        </radialGradient>
        <radialGradient id={`${id}-luz`}>
          <stop offset="0%" stopColor="#fff6d6" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff6d6" stopOpacity="0" />
        </radialGradient>
        <path id={`${id}-arco`} d={`M${x0},${y0} A126,166 0 1 1 ${x1},${y1}`} />
      </defs>
      <ellipse cx="150" cy="190" rx="118" ry="158" fill={`url(#${id}-cielo)`} />

      {/* Inscripción */}
      <text fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="12.5" fill="#5a3c08" letterSpacing="0.5">
        <textPath href={`#${id}-arco`} startOffset="50%" textAnchor="middle">
          OH MARÍA SIN PECADO CONCEBIDA, RUEGA POR NOSOTROS QUE RECURRIMOS A TI
        </textPath>
      </text>
      <text x="150" y="366" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="13" fill="#5a3c08">
        1830
      </text>

      {/* Resplandor */}
      <circle cx="150" cy="100" r={glow ? 62 : 44} fill={`url(#${id}-luz)`} />

      {/* Rayos de las manos */}
      <g stroke="#f0b429" strokeWidth="2.2" strokeLinecap="round" opacity="0.95">
        {[-46, -32, -18, -4, 10].map((d) => (
          <line key={`l${d}`} x1="94" y1="240" x2={94 + d} y2="336" />
        ))}
        {[-10, 4, 18, 32, 46].map((d) => (
          <line key={`r${d}`} x1="206" y1="240" x2={206 + d} y2="336" />
        ))}
      </g>

      {/* Manto azul */}
      <path d="M124,116 Q150,106 176,116 L198,300 Q150,312 102,300 Z" fill="#2f6fc0" />
      {/* Vestido blanco */}
      <path d="M137,120 L163,120 L174,300 Q150,307 126,300 Z" fill="#fbfbff" />
      <path d="M140,170 Q150,174 160,170" stroke="#d8dce8" strokeWidth="2" fill="none" />
      {/* Mangas y manos */}
      <path d="M128,128 L90,226 L104,236 L142,152 Z" fill="#2a63ad" />
      <path d="M172,128 L210,226 L196,236 L158,152 Z" fill="#2a63ad" />
      <circle cx="96" cy="235" r="6.5" fill="#f3d2b5" />
      <circle cx="204" cy="235" r="6.5" fill="#f3d2b5" />
      {/* Velo y rostro */}
      <path d="M130,100 Q128,72 150,70 Q172,72 170,100 L176,126 Q150,118 124,126 Z" fill="#ffffff" stroke="#d8dce8" />
      <ellipse cx="150" cy="95" rx="13" ry="15" fill="#f3d2b5" />
      <path d="M143,94 q3,2 6,0 M151,94 q3,2 6,0" stroke="#7a4a2a" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M147,103 q3,2 6,0" stroke="#b5655a" strokeWidth="1.3" fill="none" strokeLinecap="round" />

      {/* Globo */}
      <path d="M92,332 A58,34 0 0 1 208,332 Z" fill="#3f86c9" stroke="#1f4f80" strokeWidth="1.5" />
      <path d="M100,320 Q150,310 200,320 M120,304 Q150,298 180,304" stroke="#bfe0ff" strokeOpacity="0.6" fill="none" />
      {/* Pies */}
      <ellipse cx="143" cy="301" rx="7" ry="4" fill="#fbfbff" />
      <ellipse cx="157" cy="301" rx="7" ry="4" fill="#fbfbff" />
      {/* Serpiente bajo los pies */}
      <path d="M98,322 Q122,300 146,309 T194,305" stroke="#2f7d32" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M98,322 Q122,300 146,309 T194,305" stroke="#a5d66b" strokeWidth="2" strokeDasharray="2 6" fill="none" strokeLinecap="round" />
      <ellipse cx="200" cy="303" rx="9" ry="6" fill="#1f5e22" />
      <circle cx="203" cy="301" r="1.4" fill="#ffd36e" />
    </svg>
  );
}

/** La medalla con puntos para descubrir. `cara` la controla el padre (para girarla) */
export default function Medalla({
  cara,
  found,
  active,
  onTap,
}: {
  cara: "anverso" | "reverso";
  found: Set<string>;
  active: string | null;
  onTap: (id: string) => void;
}) {
  const puntos = MEDALLA.filter((p) => p.cara === cara);
  return (
    <div className="relative mx-auto aspect-[300/380] w-full max-w-[320px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)] [perspective:1200px]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={cara}
          className="absolute inset-0"
          initial={{ rotateY: -90, opacity: 0.4 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: 90, opacity: 0.4 }}
          transition={{ duration: 0.35 }}
        >
          <MedallaArte cara={cara} glow={found.has("rayos")} />
          {puntos.map((p, i) => {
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
                transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 300, damping: 18 }}
                className="absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
              >
                {!done && <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />}
                <span
                  className={`relative grid h-7 w-7 place-items-center rounded-full border-2 text-xs font-bold shadow-lg transition ${
                    on ? "scale-110 border-white bg-[#1d4e8a] text-white" : done ? "border-white bg-[#2fa36b] text-white" : "border-[#1d4e8a] bg-white text-[#1d4e8a]"
                  }`}
                >
                  {done ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : "?"}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
