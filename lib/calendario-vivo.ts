// Año Vicenciano «vivo»: lectura de los campos de texto que se editan en el admin.

export type Momento = { cuando: string; texto: string };

/** «1968 | Pablo VI…» → { cuando: "1968", texto: "Pablo VI…" } */
export function parseMomentos(raw: string | null | undefined): Momento[] {
  return (raw ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [cuando, ...rest] = l.split("|");
      return rest.length ? { cuando: cuando.trim(), texto: rest.join("|").trim() } : { cuando: "", texto: l };
    });
}

/** Curiosidades: una por párrafo (separadas por línea en blanco) */
export function parseCuriosidades(raw: string | null | undefined): string[] {
  return (raw ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}
