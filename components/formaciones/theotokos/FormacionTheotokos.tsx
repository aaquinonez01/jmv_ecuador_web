"use client";

import Portada from "@/components/formaciones/shared/Portada";
import type { Posicion } from "@/components/formaciones/catalogo";
import { IconoArte } from "./Icono";
import { P1, P2, P3, PROFUNDIZAR, SLUG, TITULO } from "./contenido";
import Theotokos from "./Theotokos";

// Portada de la formación «María, Madre de Dios»
export default function FormacionTheotokos({ posicion }: { posicion: Posicion | null }) {
  return (
    <Portada
      slug={SLUG}
      posicion={posicion}
      fecha="1 de enero · Solemnidad de Santa María, Madre de Dios"
      titulo={TITULO}
      subtitulo="Theotokos"
      intro="¿Cómo puede una mujer ser madre de Dios, si Dios existe desde siempre? Descúbrelo tocando un ícono, jugando con un concilio y armando el razonamiento de la Iglesia. Fiel al Catecismo, sin rodeos y sin herejías."
      arte={<IconoArte glow />}
      resumen="3 preguntas, 1 juego, 3 pausas"
      preguntas={[P1.pregunta, P2.pregunta, P3.pregunta]}
      recursos={PROFUNDIZAR}
      flujo={(p) => <Theotokos {...p} />}
    />
  );
}
