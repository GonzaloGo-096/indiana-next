"use client";

import dynamic from "next/dynamic";
import MarketingTracking from "../tracking/MarketingTracking";
import PageViewTracker from "../analytics/PageViewTracker";

// Igual que en PublicSiteChrome: el banner solo en el navegador, porque en el
// servidor no se sabe si la persona ya eligió (está en localStorage).
const ConsentBanner = dynamic(() => import("../analytics/ConsentBanner"), {
  ssr: false,
});

/**
 * Lo que las landings necesitan del sitio sin su menú ni su pie: la medición
 * (nuestro GTM y el de la agencia, que mide las conversiones de Ads) y el
 * aviso de cookies. Mismo orden que PublicSiteChrome.
 */
export default function OfertasChrome({ children }) {
  return (
    <>
      <MarketingTracking />
      <PageViewTracker />
      {children}
      <ConsentBanner />
    </>
  );
}
