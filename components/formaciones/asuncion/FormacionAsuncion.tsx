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
      intro="¿En serio subió en cuerpo y alma? ¿Cómo nos escucha si esperamos a Jesús? Descúbrelo jugando."
      arte={<AsuntaArte glow />}
      resumen="3 preguntas, 6 juegos, 3 pausas"
      preguntas={[P1.pregunta, P2.pregunta, P3.pregunta]}
      recursos={PROFUNDIZAR}
      flujo={(p) => <Asuncion {...p} />}
    />
  );
}
