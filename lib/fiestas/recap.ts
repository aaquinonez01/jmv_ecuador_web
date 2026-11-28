// «Así vivimos la Medalla Milagrosa»: la página de recuerdo de la novena y la fiesta
// (/fiestas/medalla-milagrosa/recuerdo) y su invitación en la portada.

/** Fiesta que tiene página de recuerdo */
export const RECAP_SLUG = "medalla-milagrosa";

/**
 * Quién la ve se decide en el admin de la fiesta («Mostrar a todos la página de recuerdo»):
 * apagado, solo los administradores; encendido, todo el mundo.
 * Esto es solo para desarrollo: NEXT_PUBLIC_RECAP_PREVIEW=1 la muestra sin sesión para revisarla.
 */
export const RECAP_PREVIEW = process.env.NEXT_PUBLIC_RECAP_PREVIEW === "1";

/**
 * Lo que se vivió, con palabras de la novena «Milagrosa, abres caminos» (2026): texto
 * tomado tal cual del comentario inicial del día 9.
 */
export const RECAP_MESSAGE = {
  lead: "Hemos hablado de caminos de encuentro, de esperanza, de reconciliación, de acogida, de justicia, de paz, de libertad y de fraternidad.",
  body: "La Virgen Milagrosa no nos lleva hacia sí como destino final: nos conduce a Jesucristo, que es el Camino y nos llama a participar de su vida y de su misión.",
  source: "Novena «Milagrosa, abres caminos», día 9",
};

/** La «Frase para guardar en el corazón» de cada día de la novena (texto literal) */
export const RECAP_PHRASES: Record<number, string> = {
  1: "Jesús no espera a que los discípulos resuelvan sus dudas para caminar junto a ellos.",
  2: "La esperanza no elimina automáticamente las dificultades; impide que las dificultades tengan la última palabra sobre nuestra vida.",
  3: "La reconciliación no consiste en fingir que nada ocurrió; comienza cuando reconocemos la verdad y nos hacemos responsables del amor.",
  4: "El prójimo no es solamente aquel que pertenece a mi grupo; también es aquel ante quien decido no pasar de largo.",
  5: "La oración que agrada a Dios no puede ser indiferente al clamor del pobre.",
  6: "En Cristo, la paz no es simple ausencia de conflicto; es el nacimiento de una humanidad reconciliada.",
  7: "Nadie tiene que recorrer solo el camino de la recuperación y la conversión.",
  8: "No somos Iglesia porque estemos uno al lado del otro, sino porque el Espíritu nos reúne en una misma vida de fe y caridad.",
  9: "El camino cristiano tiene nombre propio: Jesucristo; y sus huellas se reconocen en el amor con que servimos.",
};
