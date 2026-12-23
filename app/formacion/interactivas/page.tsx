import type { Metadata } from "next";
import RutaMariana from "@/components/formaciones/RutaMariana";

export const metadata: Metadata = {
  title: "Ruta mariana · Formaciones interactivas",
  description:
    "Conoce a tu Madre: los cuatro dogmas marianos en formaciones interactivas de JMV Ecuador, con juegos, pausas de oración y puntos. Para vivirlas en el celular o con tu comunidad.",
  alternates: { canonical: "/formacion/interactivas" },
  openGraph: { title: "Ruta mariana · JMV Ecuador", url: "/formacion/interactivas", type: "website" },
};

export default function InteractivasPage() {
  return <RutaMariana />;
}
