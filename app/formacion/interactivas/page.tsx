import type { Metadata } from "next";
import RutasHub from "@/components/formaciones/RutasHub";
import { fetchCatalogo } from "@/lib/formaciones/catalogo.server";

export const metadata: Metadata = {
  title: "Formaciones interactivas",
  description:
    "Rutas formativas interactivas de JMV Ecuador, organizadas por los cinco ejes: humano, cristocéntrico, mariano, vicenciano y eclesial. Con juegos, pausas de oración y puntos, para vivir en el celular o con tu comunidad.",
  alternates: { canonical: "/formacion/interactivas" },
  openGraph: { title: "Formaciones interactivas · JMV Ecuador", url: "/formacion/interactivas", type: "website" },
};

// Las rutas se administran en /admin (ISR + tag del catálogo)
export const revalidate = 600;

export default async function InteractivasPage() {
  return <RutasHub catalogo={await fetchCatalogo()} />;
}
