// Lo que se va armando al completar los días de una fiesta.
// - "medal": la Medalla Milagrosa, dibujada en la web (components/fiestas/Medal.tsx)
// - "layers": una imagen base y, encima, una capa por cada día completado.
//   Se configura desde el admin, así una fiesta nueva no necesita programación.
// - "path": un camino tipo mapa con zonas (p. ej. Cuaresma), días en orden y objetos.
//   Se dibuja en components/fiestas/camino/.
import { pieceInfo } from "./pieces";

export type SymbolKind = "medal" | "layers" | "path";

export interface FiestaSymbolInfo {
  kind: SymbolKind;
  /** "Corona de Adviento" */
  name: string | null;
  /** Imagen base (capas) */
  image: string | null;
  /** "vela" / "velas" */
  pieceWord: string | null;
  piecesWord: string | null;
}

type WithSymbol = { symbol?: FiestaSymbolInfo | null };
type DayPiece = { piece: string; label: string; pieceName?: string | null };

export const isMedal = (f: WithSymbol) => (f.symbol?.kind ?? "medal") === "medal";
export const isPath = (f: WithSymbol) => f.symbol?.kind === "path";

/** Palabras con las que se nombra el símbolo y sus partes en los textos de la página */
export function symbolWords(f: WithSymbol) {
  if (isMedal(f)) return { name: "Medalla", piece: "pieza", pieces: "piezas" };
  return {
    name: f.symbol?.name?.trim() || "símbolo",
    piece: f.symbol?.pieceWord?.trim() || "parte",
    pieces: f.symbol?.piecesWord?.trim() || "partes",
  };
}

/** Nombre de lo que se gana en un día */
export const dayPieceName = (f: WithSymbol, d: DayPiece) =>
  isMedal(f) ? pieceInfo(d.piece).name : d.pieceName?.trim() || d.label;

/**
 * Orden de dibujo de las capas: si el archivo empieza con un número ("4-buey-burro.svg"),
 * ese número manda (así una figura del fondo nunca tapa a otra del frente aunque se gane
 * después). Las que no tienen número quedan en el orden de los días.
 */
export function byLayerOrder<T>(items: T[], url: (t: T) => string | null | undefined): T[] {
  const order = (t: T) => {
    const m = /(?:^|\/)(\d+)-[^/]*$/.exec(url(t) ?? "");
    return m ? Number(m[1]) : Number.POSITIVE_INFINITY;
  };
  return items.map((t, i) => ({ t, i, o: order(t) })).sort((a, b) => a.o - b.o || a.i - b.i).map((x) => x.t);
}

/** "vela" → "Vela" */
export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
