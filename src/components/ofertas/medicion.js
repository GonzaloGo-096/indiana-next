/**
 * Medición del formulario de las landings (/ofertas), con el mismo sistema
 * que el resto del sitio (src/lib/analytics/README.md):
 *
 *   form_step   cada paso completado, la primera vez (step_number 1 y 2)
 *   form_submit la consulta llegó a Tecnom; GTM la cuenta como generate_lead
 *               (lead_source "form"), igual que un WhatsApp o un llamado
 *   form_error  la consulta NO llegó (error_type dice por qué)
 *
 * Con eso GA4 arma el embudo: visita → paso 1 → paso 2 → enviada, y la
 * campaña de cada uno (utm, gclid) la agrega GA4 solo.
 *
 * Nunca viaja nada de lo que escribió la persona. Del formulario solo sale lo
 * que eligió en el paso 1 (el modelo o el plan, como en una ficha) y, con la
 * medición aceptada, el código de referencia que también va a Tecnom: así una
 * consulta del CRM se cruza con su visita en GA4, como los WhatsApp.
 */

import { track } from "@/lib/analytics/dataLayer";
import { EVENTS } from "@/lib/analytics/events";
import {
  buildItemParamsFromAuto,
  buildItemParamsFromPlan,
} from "@/lib/analytics/params";
import { MODELOS_0KM, PLANES, etiqueta } from "./opciones";

/** form_id de cada landing: tiene que estar en FORM_IDS (events.js). */
export function formIdDe(variante) {
  return `oferta-${variante}`;
}

const NO_SE = "no-se";

/** Lo elegido en el paso 1, como item de GA4 (los usados buscan un tipo, no un auto). */
export function itemDeConsulta(variante, datos) {
  if (variante === "0km" && datos.modelo && datos.modelo !== NO_SE) {
    return buildItemParamsFromAuto({
      slug: datos.modelo,
      titulo: etiqueta(MODELOS_0KM, datos.modelo),
    });
  }
  if (variante === "plan-ahorro" && datos.plan && datos.plan !== NO_SE) {
    return buildItemParamsFromPlan({
      id: datos.plan,
      nombre: etiqueta(PLANES, datos.plan),
    });
  }
  return null;
}

/** Paso `indice` (desde 0) completado; `id` es el de pasos.js ("modelo", "pago"…). */
export function medirPaso(variante, indice, id) {
  track(EVENTS.FORM_STEP, {
    form_id: formIdDe(variante),
    step_number: indice + 1,
    step_name: id,
  });
}

/** La consulta llegó. `referencia` solo existe con la medición aceptada. */
export function medirEnvio(variante, datos, referencia) {
  track(EVENTS.FORM_SUBMIT, {
    form_id: formIdDe(variante),
    lead_ref: referencia,
    ...itemDeConsulta(variante, datos),
  });
}

/** Por qué no llegó, según la respuesta del servidor (sin respuesta: "red"). */
export function tipoDeError(status) {
  if (!status) return "red";
  if (status === 400) return "validacion";
  if (status === 429) return "limite";
  if (status === 503) return "no_disponible";
  return "servidor";
}

export function medirError(variante, status) {
  track(EVENTS.FORM_ERROR, {
    form_id: formIdDe(variante),
    error_type: tipoDeError(status),
  });
}

/**
 * Cada paso se cuenta una vez por visita: volver atrás y avanzar de nuevo no
 * suma otro. Devuelve la función que se llama al completar un paso.
 */
export function crearMedidorDePasos(variante) {
  const contados = new Set();
  return (indice, id) => {
    if (contados.has(indice)) return;
    contados.add(indice);
    medirPaso(variante, indice, id);
  };
}
