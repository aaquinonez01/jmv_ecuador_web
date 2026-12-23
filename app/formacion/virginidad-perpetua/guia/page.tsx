import type { Metadata } from "next";
import Guia from "@/components/formaciones/guia/Guia";
import { GUIA } from "@/components/formaciones/virginidad/guia";

export const metadata: Metadata = {
  title: `${GUIA.titulo} · Guía para el asesor`,
  description: `Guía imprimible para el asesor: «${GUIA.titulo}» con dinámicas para la reunión de comunidad.`,
  robots: { index: false },
};

export default function GuiaPage() {
  return <Guia g={GUIA} />;
}
