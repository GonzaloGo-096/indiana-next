import { notFound } from "next/navigation";
import OfertaLanding from "@/components/ofertas/OfertaLanding";
import { getVariante, VARIANTE_SLUGS } from "@/components/ofertas/variantes";

export const dynamicParams = false;

export function generateStaticParams() {
  return VARIANTE_SLUGS.map((variante) => ({ variante }));
}

export async function generateMetadata({ params }) {
  const v = getVariante((await params).variante);
  if (!v) return {};
  return {
    title: `${v.titulo} · ${v.nombre}`,
    description: v.bajada,
  };
}

export default async function OfertaPage({ params }) {
  const v = getVariante((await params).variante);
  if (!v) notFound();
  return <OfertaLanding variante={v} />;
}
