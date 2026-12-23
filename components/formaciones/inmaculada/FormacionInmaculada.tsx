"use client";

import Portada from "@/components/formaciones/shared/Portada";
import type { Posicion } from "@/components/formaciones/catalogo";
import Inmaculada from "./Inmaculada";
import { MedallaArte } from "./Medalla";
import { P1, P2, P3, PROFUNDIZAR, SLUG, TITULO } from "./contenido";

// Portada de la formación «María, Inmaculada Concepción»
export default function FormacionInmaculada({ posicion }: { posicion: Posicion | null }) {
  return (
    <Portada
      slug={SLUG}
      posicion={posicion}
      fecha="8 de diciembre · Solemnidad de la Inmaculada Concepción"
      titulo={TITULO}
      subtitulo="Kejaritoméne · llena de gracia"
      intro="Si María no tuvo pecado, ¿por qué llama a Dios «mi Salvador»? ¿Y qué pasa con «todos pecaron»? Descúbrelo girando la Medalla Milagrosa, rescatando caminantes de un pozo y uniendo a Eva con María. Fiel al Catecismo, a los concilios y a los Padres."
      arte={<MedallaArte glow />}
      resumen="3 preguntas, 4 juegos, 3 pausas"
      preguntas={[P1.pregunta, P2.pregunta, P3.pregunta]}
      recursos={PROFUNDIZAR}
      flujo={(p) => <Inmaculada {...p} />}
    />
  );
}
