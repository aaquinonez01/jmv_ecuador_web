import type { Metadata } from "next";
import FormacionInmaculada from "@/components/formaciones/inmaculada/FormacionInmaculada";

export const metadata: Metadata = {
  title: "María, Inmaculada Concepción · Formación interactiva",
  description:
    "Si María no tuvo pecado, ¿por qué llama a Dios «mi Salvador»? Una formación interactiva de JMV Ecuador sobre la Inmaculada Concepción, con la Medalla Milagrosa, fiel al Catecismo, a los concilios y a los Padres.",
  alternates: { canonical: "/formacion/inmaculada-concepcion" },
  openGraph: { title: "María, Inmaculada Concepción · JMV Ecuador", url: "/formacion/inmaculada-concepcion", type: "website" },
};

export default function InmaculadaConcepcionPage() {
  return <FormacionInmaculada />;
}
