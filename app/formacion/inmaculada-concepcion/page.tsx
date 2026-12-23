import type { Metadata } from "next";
import FormacionInmaculada from "@/components/formaciones/inmaculada/FormacionInmaculada";
import { posicion } from "@/components/formaciones/catalogo";
import { fetchCatalogo } from "@/lib/formaciones/catalogo.server";

export const metadata: Metadata = {
  title: "María, Inmaculada Concepción · Formación interactiva",
  description:
    "Si María no tuvo pecado, ¿por qué llama a Dios «mi Salvador»? Una formación interactiva de JMV Ecuador sobre la Inmaculada Concepción, con la Medalla Milagrosa, fiel al Catecismo, a los concilios y a los Padres.",
  alternates: { canonical: "/formacion/inmaculada-concepcion" },
  openGraph: { title: "María, Inmaculada Concepción · JMV Ecuador", url: "/formacion/inmaculada-concepcion", type: "website" },
};

// La ruta y su orden vienen del catálogo administrable (ISR + tag)
export const revalidate = 600;

export default async function InmaculadaConcepcionPage() {
  const catalogo = await fetchCatalogo();
  return <FormacionInmaculada posicion={posicion(catalogo, "inmaculada-concepcion")} />;
}
