import type { Metadata } from "next";
import FormacionVirginidad from "@/components/formaciones/virginidad/FormacionVirginidad";

export const metadata: Metadata = {
  title: "María, siempre Virgen · Formación interactiva",
  description:
    "¿Cómo puede María ser virgen siempre? ¿Quiénes eran los «hermanos» de Jesús? Una formación interactiva de JMV Ecuador sobre la virginidad perpetua de María y san José, fiel al Catecismo y a la Biblia.",
  alternates: { canonical: "/formacion/virginidad-perpetua" },
  openGraph: { title: "María, siempre Virgen · JMV Ecuador", url: "/formacion/virginidad-perpetua", type: "website" },
};

export default function VirginidadPerpetuaPage() {
  return <FormacionVirginidad />;
}
