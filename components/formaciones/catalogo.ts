// Catálogo de formaciones interactivas para las páginas que las presentan (/formacion y
// /formacion/interactivas). Cada formación vive en su carpeta; aquí solo su ficha.
// La Ruta mariana recorre los cuatro dogmas marianos en el orden en que la Iglesia los
// proclamó. Para abrir una estación nueva: crear su formación y pasarla a `disponible`.

export type ArteId = "icono" | "medalla" | "manto";

interface Base {
  /** Nombre del dogma */
  dogma: string;
  /** Cuándo y cómo lo proclamó la Iglesia */
  proclamado: string;
  titulo: string;
  /** Fiesta litúrgica relacionada */
  fiesta: string;
  /** La pregunta que engancha */
  gancho: string;
}

export interface FormacionDisponible extends Base {
  estado: "disponible";
  slug: string;
  href: string;
  /** Palabra clave (en cursiva bajo el título) */
  clave: string;
  /** Lo que se hace en ella */
  incluye: string[];
  arte: ArteId;
}

export interface FormacionPronto extends Base {
  estado: "pronto";
  emoji: string;
}

export type FichaFormacion = FormacionDisponible | FormacionPronto;

export interface Serie {
  id: string;
  nombre: string;
  lema: string;
  subtitulo: string;
  texto: string;
  formaciones: FichaFormacion[];
}

export const RUTA_MARIANA: Serie = {
  id: "mariana",
  nombre: "Ruta mariana",
  lema: "Conoce a tu Madre",
  subtitulo: "Los cuatro dogmas marianos",
  texto:
    "Somos Juventudes Marianas Vicencianas: María está en nuestro nombre. Esta ruta recorre las cuatro verdades sobre María que la Iglesia ha proclamado como dogmas de fe, con preguntas reales, juegos y momentos de oración, para que puedas amarla mejor y explicarla sin miedo.",
  formaciones: [
    {
      estado: "disponible",
      dogma: "Maternidad divina",
      proclamado: "Concilio de Éfeso, 431",
      slug: "maria-madre-de-dios",
      href: "/formacion/maria-madre-de-dios",
      titulo: "María, Madre de Dios",
      clave: "Theotokos",
      fiesta: "1 de enero",
      gancho: "¿Cómo puede ser Madre de Dios si Dios es eterno?",
      incluye: ["Un ícono para descubrir", "El juego de Calcedonia", "¿Fiel o herejía?"],
      arte: "icono",
    },
    {
      estado: "disponible",
      dogma: "Virginidad perpetua",
      proclamado: "Constantinopla II, 553 · Letrán, 649",
      slug: "virginidad-perpetua",
      href: "/formacion/virginidad-perpetua",
      titulo: "María, siempre Virgen",
      clave: "Aeiparthenos",
      fiesta: "Todo el año",
      gancho: "¿Virgen antes, durante y después del parto? ¿Y los «hermanos» de Jesús?",
      incluye: ["Las tres estrellas del manto", "Detectives de la Biblia", "Amar como José"],
      arte: "manto",
    },
    {
      estado: "disponible",
      dogma: "Inmaculada Concepción",
      proclamado: "Pío IX, 1854",
      slug: "inmaculada-concepcion",
      href: "/formacion/inmaculada-concepcion",
      titulo: "María, Inmaculada Concepción",
      clave: "Kejaritoméne · llena de gracia",
      fiesta: "8 de diciembre",
      gancho: "Si no tuvo pecado, ¿por qué llama a Dios «mi Salvador»?",
      incluye: ["La Medalla Milagrosa", "El pozo de las dos salvaciones", "Eva y María"],
      arte: "medalla",
    },
    {
      estado: "pronto",
      dogma: "Asunción",
      proclamado: "Pío XII, 1950",
      titulo: "María, asunta al cielo",
      fiesta: "15 de agosto",
      gancho: "¿María murió? ¿Dónde está hoy su cuerpo?",
      emoji: "☁️",
    },
  ],
};

export const disponibles = (s: Serie) => s.formaciones.filter((f): f is FormacionDisponible => f.estado === "disponible");

export const PUNTOS_POR_FORMACION = 20;

export const RUTA_HREF = "/formacion/interactivas";

/** Dónde está una formación dentro de la Ruta mariana: número de estación y sus vecinas */
export function posicion(slug: string) {
  const lista = RUTA_MARIANA.formaciones;
  const i = lista.findIndex((f) => f.estado === "disponible" && f.slug === slug);
  if (i < 0) return null;
  return {
    numero: i + 1,
    total: lista.length,
    actual: lista[i] as FormacionDisponible,
    anterior: i > 0 ? lista[i - 1] : null,
    siguiente: i < lista.length - 1 ? lista[i + 1] : null,
  };
}
