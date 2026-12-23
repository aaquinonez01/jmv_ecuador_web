import type { Metadata } from "next";
import FormacionVirginidad from "@/components/formaciones/virginidad/FormacionVirginidad";
import { posicion } from "@/components/formaciones/catalogo";
import { fetchCatalogo } from "@/lib/formaciones/catalogo.server";

export const metadata: Metadata = {
  title: "María, siempre Virgen · Formación interactiva",
  description:
    "¿Cómo puede María ser virgen siempre? ¿Quiénes eran los «hermanos» de Jesús? Una formación interactiva de JMV Ecuador sobre la virginidad perpetua de María y san José, fiel al Catecismo y a la Biblia.",
  alternates: { canonical: "/formacion/virginidad-perpetua" },
  openGraph: { title: "María, siempre Virgen · JMV Ecuador", url: "/formacion/virginidad-perpetua", type: "website" },
};

// La ruta y su orden vienen del catálogo administrable (ISR + tag)
export const revalidate = 600;

export default async function VirginidadPerpetuaPage() {
  const catalogo = await fetchCatalogo();
  return <FormacionVirginidad posicion={posicion(catalogo, "virginidad-perpetua")} />;
}
