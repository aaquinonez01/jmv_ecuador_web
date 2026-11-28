import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FeastRecap from "@/components/sections/FeastRecap";
import { fetchFiesta } from "@/lib/fiestas/server";
import { RECAP_SLUG } from "@/lib/fiestas/recap";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const fiesta = slug === RECAP_SLUG ? await fetchFiesta(slug).catch(() => null) : null;
  return {
    title: "Así vivimos la Medalla Milagrosa",
    description: "La novena y la fiesta de la Medalla Milagrosa en JMV Ecuador: los nueve caminos, las comunidades y los jóvenes que la hicieron suya.",
    // Mientras solo la vean los administradores, los buscadores no la listan
    robots: fiesta?.recapPublic ? undefined : { index: false, follow: false },
  };
}

// El recuerdo de la novena y la fiesta. El contenido se carga en el navegador: mientras
// no se abra a todos en el admin, solo se muestra a quien tenga sesión de administrador.
export default async function RecuerdoPage({ params }: Props) {
  const { slug } = await params;
  if (slug !== RECAP_SLUG) notFound();
  return <FeastRecap />;
}
