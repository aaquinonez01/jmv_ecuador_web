"use client";

import Portada from "@/components/formaciones/shared/Portada";
import type { Posicion } from "@/components/formaciones/catalogo";
import { AsuntaArte } from "./Asunta";
import Asuncion from "./Asuncion";
import { P1, P2, P3, PROFUNDIZAR, SLUG, TITULO } from "./contenido";

// Portada de la formación «María, asunta al cielo»
export default function FormacionAsuncion({ posicion }: { posicion: Posicion | null }) {
  return (
    <Portada
      slug={SLUG}
      posicion={posicion}
      fecha="15 de agosto · Solemnidad de la Asunción de la Virgen María"
      titulo={TITULO}
      subtitulo="Llevada en cuerpo y alma a la gloria del cielo"
      intro="¿En serio María subió al cielo en cuerpo y alma? ¿Dónde lo dice la Biblia? Y si todavía esperamos que Jesús vuelva, ¿cómo puede ella ya estar en el cielo escuchándonos? Descúbrelo con la mujer vestida de sol, el Arca de la Alianza y lo que la Iglesia ha creído desde siempre."
      arte={<AsuntaArte glow />}
      resumen="3 preguntas, 7 juegos, 3 pausas"
      preguntas={[P1.pregunta, P2.pregunta, P3.pregunta]}
      recursos={PROFUNDIZAR}
      flujo={(p) => <Asuncion {...p} />}
    />
  );
}
