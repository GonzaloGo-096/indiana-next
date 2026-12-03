"use client";

/**
 * AnalyticsWrapper - Client Component wrapper para Analytics
 * 
 * Permite lazy loading de Analytics sin afectar el Server Component layout
 * 
 * @author Indiana Peugeot
 * @version 1.0.0
 */

import dynamic from "next/dynamic";

const Analytics = dynamic(
  () => import("@vercel/analytics/react").then((mod) => mod.Analytics),
  { ssr: false } // Analytics no necesita SSR
);

// Una de cada cinco visitas: el plan gratis de Vercel corta en 10.000 datos por
// mes y cada visita manda varios.
const MUESTRA_VELOCIDAD = 0.2;

// Velocidad de carga con visitas reales (lo pidió el cliente). No usa cookies.
const SpeedInsights = dynamic(
  () => import("@vercel/speed-insights/next").then((mod) => mod.SpeedInsights),
  { ssr: false }
);

export default function AnalyticsWrapper() {
  return (
    <>
      <Analytics />
      <SpeedInsights sampleRate={MUESTRA_VELOCIDAD} />
    </>
  );
}



