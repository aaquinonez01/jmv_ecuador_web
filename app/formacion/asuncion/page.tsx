import type { Metadata } from "next";
import FormacionAsuncion from "@/components/formaciones/asuncion/FormacionAsuncion";
import { posicion } from "@/components/formaciones/catalogo";
import { fetchCatalogo } from "@/lib/formaciones/catalogo.server";

export const metadata: Metadata = {
  title: "María, asunta al cielo · Formación interactiva",
  description:
    "¿María subió al cielo en cuerpo y alma? ¿Dónde lo dice la Biblia? ¿Cómo nos escucha si esperamos la venida de Jesús? Una formación interactiva de JMV Ecuador sobre el dogma de la Asunción, fiel al Catecismo y a la Biblia.",
  alternates: { canonical: "/formacion/asuncion" },
  openGraph: { title: "María, asunta al cielo · JMV Ecuador", url: "/formacion/asuncion", type: "website" },
};

// La ruta y su orden vienen del catálogo administrable (ISR + tag)
export const revalidate = 600;

export default async function AsuncionPage() {
  const catalogo = await fetchCatalogo();
  return <FormacionAsuncion posicion={posicion(catalogo, "asuncion")} />;
}
