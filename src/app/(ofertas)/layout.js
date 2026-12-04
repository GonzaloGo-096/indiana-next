import OfertasChrome from "@/components/ofertas/OfertasChrome";

/**
 * Las landings de Google Ads van fuera del menú del sitio y fuera de Google:
 * se llega solo desde el anuncio. "noindex" evita que compitan en las
 * búsquedas con /0km, /planes y /usados; los anuncios funcionan igual.
 * Tampoco están en el sitemap.
 */
export const metadata = {
  robots: { index: false, follow: false },
};

export default function OfertasLayout({ children }) {
  return <OfertasChrome>{children}</OfertasChrome>;
}
