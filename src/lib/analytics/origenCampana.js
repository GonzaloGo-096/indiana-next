/**
 * De qué campaña vino la visita, como código corto para el mensaje de
 * WhatsApp: "(Ref. web G4-E3HDT)". El link de WhatsApp no deja pasar otra cosa
 * que el texto, y Tecnom lo necesita para no dejar el origen "No identificado".
 *
 * Apagado hasta que Tecnom confirme el formato: se prende con
 * NEXT_PUBLIC_WHATSAPP_ORIGEN=true. `lead_ref` sigue llevando solo la referencia,
 * pero el clic de salida automático de GA4 copia la dirección del link: antes
 * de prenderlo, mirar en la red si ahí viaja también el código.
 */
import { CANALES } from "@/config/campanasOrigen";
import { withEntryCampaign } from "./campanaEntrada";

const CLICS_GOOGLE = ["gclid", "gbraid", "wbraid"];
const PAGO = /^(cpc|ppc|paid.*)$/;
const FUENTES_META = /^(facebook|fb|instagram|ig|meta)$/;

function canalDe(params) {
  const fuente = (params.get("utm_source") || "").toLowerCase();
  const pago = PAGO.test((params.get("utm_medium") || "").toLowerCase());
  // El utm de Meta va antes que el gclid: es la etiqueta que puso la agencia.
  if (pago && FUENTES_META.test(fuente)) return "meta";
  if (CLICS_GOOGLE.some((c) => params.get(c))) return "google";
  return pago && fuente === "google" ? "google" : null;
}

/** @returns {string | null} null si la visita no vino de un anuncio conocido */
export function codigoDeOrigen(href, canales = CANALES) {
  let params;
  try {
    params = new URL(withEntryCampaign(href)).searchParams;
  } catch {
    // Sin dirección legible no hay origen: el mensaje sale como hoy.
    return null;
  }
  const canal = canalDe(params);
  if (!canal) return null;
  const { general, campanas } = canales[canal];
  const nombre = (params.get("utm_campaign") || "").trim().toLowerCase();
  return Object.hasOwn(campanas, nombre) ? campanas[nombre] : general;
}

/** La referencia como se escribe en el mensaje, con el origen si está prendido. */
export function refConOrigen(ref, href) {
  if (process.env.NEXT_PUBLIC_WHATSAPP_ORIGEN !== "true") return ref;
  const codigo = codigoDeOrigen(href);
  return codigo ? `${codigo}-${ref}` : ref;
}
