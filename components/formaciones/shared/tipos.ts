// Tipos y datos comunes a todas las formaciones interactivas.

export interface Cita {
  /** Texto literal (va entre comillas) */
  texto: string;
  fuente: string;
  /** Paráfrasis que introduce el fragmento literal (va sin comillas) */
  antes?: string;
}

export interface Opcion {
  texto: string;
  ok: boolean;
  /** Lo que se le responde al elegirla */
  eco: string;
}

export interface PasoChat {
  pregunta: string;
  opciones: Opcion[];
}

export interface Tarjeta {
  frase: string;
  fiel: boolean;
  porque: string;
}

export interface ErrorDoctrinal {
  nombre: string;
  texto: string;
}

export interface Oracion {
  titulo: string;
  nota: string;
  /** Uno o varios párrafos */
  texto: string[];
}

// «Sigue profundizando»
export type CaminoId = "hoy" | "semana" | "fondo";

export const CAMINOS: { id: CaminoId; emoji: string; titulo: string; sub: string }[] = [
  { id: "hoy", emoji: "⏱️", titulo: "Tengo 5 minutos", sub: "Para hoy, en el celular" },
  { id: "semana", emoji: "📖", titulo: "Una lectura esta semana", sub: "Documentos y libros accesibles" },
  { id: "fondo", emoji: "🎓", titulo: "Estudiarlo a fondo", sub: "Para quien quiere ir a la raíz" },
];

export type TipoRecurso = "Biblia" | "Iglesia" | "Padres" | "Libro" | "Santos" | "Para visitar";

export const TIPO_EMOJI: Record<TipoRecurso, string> = {
  Biblia: "📜",
  Iglesia: "⛪",
  Padres: "🕯️",
  Libro: "📚",
  Santos: "✨",
  "Para visitar": "🗺️",
};

export interface Recurso {
  camino: CaminoId;
  tipo: TipoRecurso;
  titulo: string;
  autor?: string;
  porque: string;
  href?: string;
}

export const VAT = "https://www.vatican.va";
