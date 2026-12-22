import type { Metadata } from "next";
import FormacionTheotokos from "@/components/formaciones/theotokos/FormacionTheotokos";

export const metadata: Metadata = {
  title: "María, Madre de Dios · Formación interactiva",
  description:
    "¿Cómo puede María ser Madre de Dios si Dios es eterno? Una formación interactiva de JMV Ecuador sobre la Theotokos, fiel al Catecismo y a los concilios, para vivir sola o en comunidad.",
  alternates: { canonical: "/formacion/maria-madre-de-dios" },
  openGraph: { title: "María, Madre de Dios · JMV Ecuador", url: "/formacion/maria-madre-de-dios", type: "website" },
};

export default function MariaMadreDeDiosPage() {
  return <FormacionTheotokos />;
}
