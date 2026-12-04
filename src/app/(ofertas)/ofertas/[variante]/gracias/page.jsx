import { notFound } from "next/navigation";
import GraciasOferta from "@/components/ofertas/GraciasOferta";
import { getVariante, VARIANTE_SLUGS } from "@/components/ofertas/variantes";

export const dynamicParams = false;

export function generateStaticParams() {
  return VARIANTE_SLUGS.map((variante) => ({ variante }));
}

export const metadata = {
  title: "¡Gracias!",
};

export default async function GraciasPage({ params }) {
  const v = getVariante((await params).variante);
  if (!v) notFound();
  return <GraciasOferta variante={v} />;
}
