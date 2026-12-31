// Vale y Mati: dos jóvenes de JMV que cuentan cada fecha del Año Vicenciano.
// Llevan la pañoleta azul y la Medalla Milagrosa. SVG plano (sin ids), con parpadeo
// y boca que habla por CSS (ver .pj-* en globals.css).

export type PersonajeId = "vale" | "mati";
export type Animo = "habla" | "piensa" | "feliz" | "quieto";

export const PERSONAJES: Record<PersonajeId, { nombre: string; frase: string }> = {
  vale: { nombre: "Vale", frase: "Soy Vale, de JMV" },
  mati: { nombre: "Mati", frase: "Soy Mati, de JMV" },
};

/** Cada fecha tiene siempre el mismo narrador (se turnan según el slug) */
export function personajeDe(slug: string): PersonajeId {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h % 2 === 0 ? "vale" : "mati";
}

const PIEL = "#d9a07a";
const PIEL_SOMBRA = "#c48761";
const PELO = "#2b1a12";

export default function Personaje({
  id,
  animo = "quieto",
  className,
  saluda = false,
  cara = false,
}: {
  id: PersonajeId;
  animo?: Animo;
  className?: string;
  /** Levanta la mano para saludar */
  saluda?: boolean;
  /** Solo la cara (para avatares redondos) */
  cara?: boolean;
}) {
  const vale = id === "vale";
  const piensa = animo === "piensa";
  // Las pupilas miran arriba cuando piensa
  const py = piensa ? -4 : 0;
  const px = piensa ? 3 : 0;
  return (
    <svg viewBox={cara ? "30 22 140 140" : "0 0 200 230"} className={className} role="img" aria-label={`${PERSONAJES[id].nombre}, joven de JMV`}>
      {/* Pelo de atrás (Vale: melena y cola) */}
      {vale && (
        <g fill={PELO}>
          <path d="M44 92 C40 40 160 40 156 92 L160 150 C150 160 136 150 134 140 L66 140 C64 150 50 160 40 150 Z" />
          <path className="pj-cola" d="M150 70 C186 74 190 120 172 150 C184 116 170 96 150 96 Z" />
        </g>
      )}

      {/* Cuerpo: camiseta */}
      <path d="M38 230 C40 186 64 166 100 166 C136 166 160 186 162 230 Z" fill={vale ? "#ffffff" : "#eaf2ff"} />
      <path d="M38 230 C40 186 64 166 100 166 C136 166 160 186 162 230" fill="none" stroke="#cdd8ea" strokeWidth="2" />
      {/* Cuello */}
      <rect x="86" y="140" width="28" height="30" rx="10" fill={PIEL_SOMBRA} />

      {/* Pañoleta azul de JMV con borde blanco */}
      <path d="M62 170 C80 182 120 182 138 170 L100 222 Z" fill="#1d4e8a" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M70 168 C86 178 114 178 130 168" fill="none" stroke="#163d70" strokeWidth="6" strokeLinecap="round" />
      {/* Nudo y Medalla */}
      <circle cx="100" cy="180" r="7" fill="#163d70" stroke="#ffffff" strokeWidth="2" />
      <line x1="100" y1="187" x2="100" y2="196" stroke="#d9a63a" strokeWidth="2" />
      <ellipse cx="100" cy="203" rx="7" ry="9" fill="#f5c867" stroke="#a8741c" strokeWidth="1.5" />
      <path d="M97 200 L100 205 L103 200 M100 198 v-2" stroke="#a8741c" strokeWidth="1.3" fill="none" strokeLinecap="round" />

      {/* Brazo que saluda */}
      {saluda && (
        <g className="pj-mano">
          <path d="M150 196 C166 180 172 160 170 140" stroke={vale ? "#ffffff" : "#eaf2ff"} strokeWidth="18" strokeLinecap="round" fill="none" />
          <circle cx="170" cy="132" r="12" fill={PIEL} />
          <path d="M162 124 l-3 -8 M168 121 l-1 -9 M175 122 l2 -8" stroke={PIEL} strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {/* Cabeza */}
      <circle cx="44" cy="98" r="10" fill={PIEL_SOMBRA} />
      <circle cx="156" cy="98" r="10" fill={PIEL_SOMBRA} />
      <ellipse cx="100" cy="92" rx="56" ry="58" fill={PIEL} />

      {/* Pelo de arriba */}
      {vale ? (
        <path
          d="M44 92 C42 44 74 28 104 30 C138 32 160 56 156 92 C148 70 132 58 112 56 C116 64 112 70 106 72 C100 60 86 56 72 60 C60 66 50 78 44 92 Z"
          fill={PELO}
        />
      ) : (
        <path
          d="M46 90 C40 52 66 30 100 30 C136 30 162 52 154 90 C150 74 142 64 130 60 C126 68 116 68 112 60 C106 68 94 68 90 60 C84 68 72 68 68 60 C58 66 50 76 46 90 Z"
          fill={PELO}
        />
      )}
      {vale && <circle cx="138" cy="56" r="8" fill="#e85d75" />}

      {/* Cejas */}
      <path d={piensa ? "M68 74 q12 -8 22 -2" : "M68 78 q12 -6 22 0"} stroke={PELO} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={piensa ? "M110 70 q12 -6 22 2" : "M110 78 q12 -6 22 0"} stroke={PELO} strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Ojos (parpadean) */}
      <g className="pj-ojos">
        <ellipse cx="80" cy="96" rx="9" ry="11" fill="#ffffff" />
        <ellipse cx="120" cy="96" rx="9" ry="11" fill="#ffffff" />
        <circle cx={80 + px} cy={97 + py} r="6.5" fill="#3b2314" />
        <circle cx={120 + px} cy={97 + py} r="6.5" fill="#3b2314" />
        <circle cx={82 + px} cy={94 + py} r="2.2" fill="#ffffff" />
        <circle cx={122 + px} cy={94 + py} r="2.2" fill="#ffffff" />
      </g>

      {/* Mejillas */}
      <circle cx="66" cy="114" r="8" fill="#ef7f7f" opacity="0.35" />
      <circle cx="134" cy="114" r="8" fill="#ef7f7f" opacity="0.35" />

      {/* Boca */}
      {animo === "habla" ? (
        <g>
          <path className="pj-boca-a" d="M88 120 q12 16 24 0 Z" fill="#8a2c2c" />
          <ellipse className="pj-boca-b" cx="100" cy="124" rx="8" ry="5" fill="#8a2c2c" />
        </g>
      ) : piensa ? (
        <path d="M96 126 q8 -4 14 0" stroke="#8a2c2c" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M84 118 q16 18 32 0" stroke="#8a2c2c" strokeWidth="4" fill={animo === "feliz" ? "#8a2c2c" : "none"} strokeLinecap="round" strokeLinejoin="round" />
      )}

      {/* Mano en la barbilla cuando piensa */}
      {piensa && (
        <g>
          <path d="M60 230 C56 196 70 166 92 150" stroke={vale ? "#ffffff" : "#eaf2ff"} strokeWidth="18" strokeLinecap="round" fill="none" />
          <circle cx="98" cy="146" r="12" fill={PIEL} />
          <path d="M104 138 l6 -6" stroke={PIEL} strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
