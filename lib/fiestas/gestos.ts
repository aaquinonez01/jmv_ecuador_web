// Los gestos interactivos del camino de Cuaresma: cada día puede tener uno (campo «gesture»).
// La lista la usan el admin (para elegir) y la página del día (para mostrarlo).

export const GESTOS = [
  { id: "ceniza", emoji: "⚱️", nombre: "Ceniza: quemar los ramos y trazar la cruz" },
  { id: "tres", emoji: "🎯", nombre: "Mis tres compromisos: oración, ayuno y limosna" },
  { id: "vuelta", emoji: "🔄", nombre: "Conversión: el hijo que se da la vuelta" },
  { id: "escuchar", emoji: "🤫", nombre: "Haz silencio y escucha" },
  { id: "examen", emoji: "🔍", nombre: "Examen de conciencia y pasos de la confesión" },
  { id: "semana", emoji: "🗓️", nombre: "Las 8 cartas de la Semana Santa" },
  { id: "triduo", emoji: "🕯️", nombre: "El Triduo: tres velas, una sola Pascua" },
  { id: "ramos", emoji: "🌿", nombre: "Domingo de Ramos paso a paso" },
  { id: "perfume", emoji: "🏺", nombre: "Lunes a Miércoles Santo: el perfume de Betania" },
  { id: "jueves", emoji: "🫗", nombre: "Jueves Santo: lavar los pies y velar con Jesús" },
  { id: "cruz", emoji: "✝️", nombre: "Viernes Santo: adorar la cruz y las 7 palabras" },
  { id: "vigilia", emoji: "🔥", nombre: "Sábado Santo: la Vigilia Pascual" },
  { id: "sepulcro", emoji: "🪨", nombre: "Pascua: el sepulcro vacío y los 50 días" },
  { id: "plan", emoji: "🎒", nombre: "Mi plan para vivir la Semana Santa" },
] as const;

export type GestoId = (typeof GESTOS)[number]["id"];

export const esGesto = (id: string | null | undefined): id is GestoId => GESTOS.some((g) => g.id === id);

/** «Escritura: …» / «Magisterio: …» / «Tradición: …» → los tres sellos */
export type Sello = { tipo: "escritura" | "magisterio" | "tradicion"; texto: string };

export function parseSellos(raw: string | null | undefined): Sello[] {
  if (!raw) return [];
  const out: Sello[] = [];
  for (const l of raw.split("\n")) {
    const m = l.match(/^\s*(Escritura|Magisterio|Tradici[oó]n)\s*:\s*(.+)$/i);
    if (!m) continue;
    const k = m[1].toLowerCase();
    out.push({ tipo: k.startsWith("e") ? "escritura" : k.startsWith("m") ? "magisterio" : "tradicion", texto: m[2].trim() });
  }
  return out;
}
