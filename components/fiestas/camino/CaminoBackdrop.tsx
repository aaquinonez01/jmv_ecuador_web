// Fondo del camino de Cuaresma: el morado del tiempo litúrgico, con un resplandor de
// amanecer arriba (la Pascua que se acerca). `glow` tiñe ese resplandor con el color de
// la zona del día.

export const LENT = {
  deep: "#22112e",
  purple: "#3d1d4f",
  plum: "#562a5e",
  dusk: "#6e3a5f",
} as const;

export default function CaminoBackdrop({ glow = "#f5b83d" }: { glow?: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(70% 420px at 50% 0%, ${glow}55 0%, transparent 70%),
            radial-gradient(60% 50% at 85% 35%, ${LENT.plum}aa 0%, transparent 70%),
            radial-gradient(60% 45% at 10% 70%, ${LENT.dusk}66 0%, transparent 70%),
            linear-gradient(180deg, ${LENT.purple} 0%, ${LENT.deep} 38%, ${LENT.purple} 72%, ${LENT.plum} 100%)`,
        }}
      />
      {/* Textura muy suave de arena */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.2px)",
          backgroundSize: "7px 7px",
        }}
      />
    </div>
  );
}

/** El desierto con la cruz en la colina y el sol de Pascua que asoma (franja bajo la portada) */
export function DesertHorizon() {
  return (
    <svg aria-hidden="true" className="block h-[150px] w-full sm:h-[200px]" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice">
      <defs>
        <radialGradient id="camino-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe7a3" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#f5b83d" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f5b83d" stopOpacity="0" />
        </radialGradient>
        {/* La duna de adelante se funde con el fondo (sin corte) */}
        <linearGradient id="camino-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f2042" stopOpacity="1" />
          <stop offset="100%" stopColor="#3f2042" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* El sol que asoma: la Pascua */}
      <circle cx="600" cy="150" r="130" fill="url(#camino-sun)" />
      {/* Dunas lejanas → cercanas */}
      <path d="M0 150 C 180 110, 330 120, 480 140 S 820 100, 1000 125 S 1150 135, 1200 120 V260 H0Z" fill="#6b3a5c" opacity="0.75" />
      <path d="M0 185 C 200 150, 380 175, 560 160 S 900 140, 1200 170 V260 H0Z" fill="#552c4f" opacity="0.9" />
      {/* La cruz en la colina, recortada contra el sol */}
      <g transform="translate(600 48)" fill="#1c0b24">
        <rect x="-6" y="0" width="12" height="110" rx="2" />
        <rect x="-30" y="24" width="60" height="11" rx="2" />
      </g>
      <path d="M0 215 C 240 190, 470 225, 700 205 S 1050 190, 1200 210 V260 H0Z" fill="url(#camino-front)" />
    </svg>
  );
}
