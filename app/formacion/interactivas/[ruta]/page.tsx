import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RutaFormativa from "@/components/formaciones/RutaFormativa";
import { hrefRuta } from "@/components/formaciones/catalogo";
import { fetchCatalogo } from "@/lib/formaciones/catalogo.server";

// Una ruta formativa (p. ej. /formacion/interactivas/mariana). Se administra en /admin.
export const revalidate = 600;

type Props = { params: Promise<{ ruta: string }> };

export async function generateStaticParams() {
  const { routes } = await fetchCatalogo();
  return routes.map((r) => ({ ruta: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ruta } = await params;
  const r = (await fetchCatalogo()).routes.find((x) => x.slug === ruta);
  if (!r) return { title: "Ruta no encontrada" };
  const title = `${r.name}${r.motto ? ` · ${r.motto}` : ""}`;
  return {
    title,
    description: r.description ?? `${r.name}: formaciones interactivas de JMV Ecuador.`,
    alternates: { canonical: hrefRuta(r.slug) },
    openGraph: { title: `${title} · JMV Ecuador`, url: hrefRuta(r.slug), type: "website" },
  };
}

export default async function RutaPage({ params }: Props) {
  const { ruta } = await params;
  const r = (await fetchCatalogo()).routes.find((x) => x.slug === ruta);
  if (!r) notFound();
  return <RutaFormativa ruta={r} />;
}
