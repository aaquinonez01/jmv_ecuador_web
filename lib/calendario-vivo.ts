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

export type Linea =
  | { tipo: "msg"; quien: "vale" | "mati"; texto: string }
  | { tipo: "quiz"; pregunta: string; opciones: string[]; correcta: number };

/**
 * La conversación: «Vale: …», «Mati: …» y «Quiz: pregunta | opción | *correcta | opción».
 * Las líneas que no siguen el formato se ignoran.
 */
export function parseCharla(raw: string | null | undefined): Linea[] {
  const out: Linea[] = [];
  for (const l of (raw ?? "").split("\n").map((x) => x.trim())) {
    const m = /^(vale|mati|quiz)\s*:\s*(.+)$/i.exec(l);
    if (!m) continue;
    const quien = m[1].toLowerCase();
    if (quien === "quiz") {
      const [pregunta, ...ops] = m[2].split("|").map((x) => x.trim());
      const correcta = ops.findIndex((o) => o.startsWith("*"));
      const opciones = ops.map((o) => o.replace(/^\*\s*/, "")).filter(Boolean);
      if (pregunta && opciones.length >= 2 && correcta >= 0) out.push({ tipo: "quiz", pregunta, opciones, correcta });
    } else {
      out.push({ tipo: "msg", quien: quien as "vale" | "mati", texto: m[2] });
    }
  }
  return out;
}

/**
 * Sin conversación escrita: se arma una con la historia, en burbujas cortas,
 * con preguntas del amigo entre párrafo y párrafo.
 */
export function charlaDesdeHistoria(paragraphs: string[], narra: "vale" | "mati"): Linea[] {
  const otro = narra === "vale" ? "mati" : "vale";
  const PREGUNTAS = ["¿Y luego qué pasó? 👀", "¡No sabía! ¿Qué más?", "¿Y eso qué tiene que ver con nosotros?", "¡Wow! Cuéntame más 🤩"];
  const out: Linea[] = [{ tipo: "msg", quien: otro, texto: "¿Qué celebramos hoy? 🤔" }];
  paragraphs.forEach((p, i) => {
    if (i > 0) out.push({ tipo: "msg", quien: otro, texto: PREGUNTAS[(i - 1) % PREGUNTAS.length] });
    // Frases de hasta ~140 letras por burbuja
    const frases = p.match(/[^.!?]+[.!?]+["»”]?\s*/g) ?? [p];
    let buf = "";
    for (const f of frases) {
      if (buf && (buf + f).length > 140) {
        out.push({ tipo: "msg", quien: narra, texto: buf.trim() });
        buf = "";
      }
      buf += f;
    }
    if (buf.trim()) out.push({ tipo: "msg", quien: narra, texto: buf.trim() });
  });
  return out;
}

/** Curiosidades: una por párrafo (separadas por línea en blanco) */
export function parseCuriosidades(raw: string | null | undefined): string[] {
  return (raw ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}
