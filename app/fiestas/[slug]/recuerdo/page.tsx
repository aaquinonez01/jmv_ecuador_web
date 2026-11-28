import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FeastRecap from "@/components/sections/FeastRecap";
import { RECAP_PUBLIC, RECAP_SLUG } from "@/lib/fiestas/recap";

type Props = { params: Promise<{ slug: string }> };

export const metadata: Metadata = {
  title: "Así vivimos la Medalla Milagrosa",
  description: "La novena y la fiesta de la Medalla Milagrosa en JMV Ecuador: los nueve caminos, las comunidades y los jóvenes que la hicieron suya.",
  // Mientras solo la vean los administradores, los buscadores no la listan
  robots: RECAP_PUBLIC ? undefined : { index: false, follow: false },
};

// El recuerdo de la novena y la fiesta. El contenido se carga en el navegador:
// mientras no sea público, solo se muestra a quien tenga sesión de administrador.
export default async function RecuerdoPage({ params }: Props) {
  const { slug } = await params;
  if (slug !== RECAP_SLUG) notFound();
  return <FeastRecap />;
}
