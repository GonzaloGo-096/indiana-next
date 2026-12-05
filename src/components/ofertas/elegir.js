/**
 * "Cotizar" en una tarjeta (o "Que me llamen" en la barra del celular)
 * completa el formulario y lleva hasta él. Las tarjetas y el formulario están
 * en partes distintas de la página, así que se hablan con un evento del
 * navegador en vez de compartir estado.
 */

export const EVENTO_ELEGIR = "indiana:oferta-elegir";
export const ID_FORMULARIO = "formulario";

/** @param {Record<string, string | boolean>} valores - campos a completar */
export function elegirEnFormulario(valores = {}) {
  window.dispatchEvent(new CustomEvent(EVENTO_ELEGIR, { detail: valores }));
  document
    .getElementById(ID_FORMULARIO)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}
