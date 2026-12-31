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
      intro="¿Cómo puede una mujer ser madre de Dios, si Dios existe desde siempre? Arma un ícono, vota en el Concilio de Éfeso, experimenta en el laboratorio, caza herejías y escapa de 3 candados. Fiel al Catecismo, sin rodeos y sin herejías."
      arte={<IconoArte glow />}
      resumen="8 juegos, 3 preguntas, 3 pausas"
      preguntas={[P1.pregunta, P2.pregunta, P3.pregunta]}
      recursos={PROFUNDIZAR}
      flujo={(p) => <Theotokos {...p} />}
    />
  );
}
