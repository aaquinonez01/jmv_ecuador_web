import type { Metadata } from "next";
import Dinamicas from "@/components/fiestas/Dinamicas";
import { fetchDinamicas } from "@/lib/fiestas/server";

export const metadata: Metadata = {
  title: "Dinámicas",
  description:
    "Novenas, caminos y retos de JMV Ecuador para vivir cada tiempo del año: la Cuaresma, la Medalla Milagrosa y más, con un tema cada día, oración, preguntas y puntos.",
  alternates: { canonical: "/dinamicas" },
  openGraph: { title: "Dinámicas · JMV Ecuador", url: "/dinamicas", type: "website" },
};

// Se refresca cada minuto: una dinámica pasa de «próxima» a «en curso» por fecha
export const revalidate = 60;

export default async function DinamicasPage() {
  const data = await fetchDinamicas();
  return <Dinamicas today={data?.today ?? new Date().toISOString().slice(0, 10)} fiestas={data?.fiestas ?? []} />;
}
