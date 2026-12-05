/**
 * Opciones de los campos del formulario de las landings.
 *
 * Los modelos y los planes salen de los datos de la web (src/data), no de una
 * lista escrita a mano: así no quedan viejos cuando cambia un plan.
 * `value` es lo que viaja y se valida; `label` es lo que ve la persona y lo
 * que llega a Tecnom.
 */

import { getAllModelos } from "@/data/modelos";
import { getAllPlanes } from "@/data/planes";

const NO_SE = { value: "no-se", label: "Todavía no sé" };

export const MEDIOS = Object.freeze([
  { value: "whatsapp", label: "WhatsApp" },
  { value: "llamada", label: "Llamada" },
  { value: "mail", label: "Mail" },
]);

export const MODELOS_0KM = Object.freeze([
  ...getAllModelos().map((m) => ({ value: m.slug, label: m.nombre })),
  NO_SE,
]);

export const FORMAS_DE_PAGO = Object.freeze([
  { value: "contado", label: "Contado" },
  { value: "financiado", label: "Financiado" },
  { value: "usado-mas-diferencia", label: "Entrego mi usado + diferencia" },
  NO_SE,
]);

export const PLANES = Object.freeze([
  ...getAllPlanes().map((p) => ({ value: p.id, label: p.plan })),
  NO_SE,
]);

// El informe proponía "hasta 250.000; desde 250.000; desde 380.000", que se
// pisan. Quedan como rangos que no se cruzan (decidido el 4-dic-2026).
export const CUOTAS = Object.freeze([
  { value: "hasta-250", label: "Hasta $250.000" },
  { value: "250-a-380", label: "De $250.000 a $380.000" },
  { value: "mas-de-380", label: "Más de $380.000" },
]);

export const TIPOS_DE_USADO = Object.freeze([
  { value: "chico", label: "Auto chico / hatchback" },
  { value: "sedan", label: "Sedán" },
  { value: "suv", label: "SUV / crossover" },
  { value: "pickup", label: "Pick-up / utilitario" },
  NO_SE,
  // No se muestra en el paso 1: lo elige la tarjeta "Consultar" de un auto
  // del stock, que además completa cuál (autoStock).
  { value: "stock", label: "Un auto del stock", oculta: true },
]);

export const valores = (opciones) => opciones.map((o) => o.value);

/** El texto de una opción a partir de su valor (o el valor, si no está). */
export function etiqueta(opciones, value) {
  return opciones.find((o) => o.value === value)?.label ?? value;
}
