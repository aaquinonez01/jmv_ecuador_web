"use client";

import Portada from "@/components/formaciones/shared/Portada";
import type { Posicion } from "@/components/formaciones/catalogo";
import { MantoArte } from "./Manto";
import { P1, P2, P3, PROFUNDIZAR, SLUG, TITULO } from "./contenido";
import Virginidad from "./Virginidad";

// Portada de la formación «María, siempre Virgen»
export default function FormacionVirginidad({ posicion }: { posicion: Posicion | null }) {
  return (
    <Portada
      slug={SLUG}
      posicion={posicion}
      fecha="Dogma de la virginidad perpetua · Aeiparthenos"
      titulo={TITULO}
      subtitulo="Virgen antes, durante y después del parto"
      intro="¿Cómo puede alguien ser virgen siempre? ¿Quiénes eran los «hermanos» de Jesús? ¿Por qué «primogénito»? Descúbrelo encendiendo las tres estrellas del manto, haciendo de detective con la Biblia y aprendiendo a amar como san José."
      arte={<MantoArte glow />}
      resumen="3 preguntas, 6 juegos, 3 pausas"
      preguntas={[P1.pregunta, P2.pregunta, P3.pregunta]}
      recursos={PROFUNDIZAR}
      flujo={(p) => <Virginidad {...p} />}
    />
  );
}
