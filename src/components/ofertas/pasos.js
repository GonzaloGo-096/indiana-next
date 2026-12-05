/**
 * El formulario de las landings, partido en 3 pasos: primero lo que le
 * interesa a la persona y al final sus datos (Polestar, Porsche y Tesla lo
 * hacen así; investigación del 4-dic-2026).
 *
 * Los datos que se piden son exactamente los del esquema (ofertaSchema): solo
 * cambia el orden. `campos` son los que se validan antes de pasar al siguiente.
 * `detalle` explica el paso en el encabezado mientras no tiene respuesta.
 */

import { FORMAS_DE_PAGO, CUOTAS } from "./opciones";

const CONTACTO = Object.freeze({
  id: "contacto",
  etiqueta: "Información de contacto",
  detalle: "WhatsApp, llamada o mail",
  // La pregunta es la de la botonera, que va primero: así no quedan dos
  // títulos seguidos (la botonera la lleva solo para lectores de pantalla).
  pregunta: "¿Cómo preferís que te contactemos?",
  ayuda: "Último paso. Un asesor te contacta por el medio que elijas.",
  tipo: "contacto",
  campos: ["nombre", "celular", "medio", "email"],
});

export const PASOS = Object.freeze({
  "0km": [
    {
      id: "modelo",
      etiqueta: "Modelo",
      detalle: "Elegí tu Peugeot",
      pregunta: "¿Qué Peugeot te interesa?",
      ayuda: "Elegí uno. Si todavía no sabés, te ayudamos.",
      tipo: "mosaico",
      campo: "modelo",
      campos: ["modelo"],
    },
    {
      id: "pago",
      etiqueta: "Condiciones de operación",
      detalle: "Contado, cuotas o usado",
      pregunta: "¿Cómo pensás pagarlo?",
      ayuda: "Así el asesor te llega con números concretos.",
      tipo: "opciones",
      campo: "pago",
      opciones: FORMAS_DE_PAGO,
      campos: ["pago"],
    },
    CONTACTO,
  ],
  "plan-ahorro": [
    {
      id: "plan",
      etiqueta: "Plan",
      detalle: "Elegí tu plan",
      pregunta: "¿Qué plan te interesa?",
      ayuda: "Te mostramos la cuota de hoy de cada uno.",
      tipo: "mosaico",
      campo: "plan",
      campos: ["plan"],
    },
    {
      id: "cuota",
      etiqueta: "Cuota",
      detalle: "La que te queda cómoda",
      pregunta: "¿Qué cuota mensual te queda cómoda?",
      ayuda: "Con esto te recomendamos el plan que mejor encaja.",
      tipo: "opciones",
      campo: "cuota",
      opciones: CUOTAS,
      campos: ["cuota"],
    },
    CONTACTO,
  ],
  usados: [
    {
      id: "tipo",
      etiqueta: "Auto",
      detalle: "Qué estás buscando",
      pregunta: "¿Qué tipo de auto buscás?",
      ayuda: "Con esto te mandamos opciones del stock que encajen.",
      tipo: "mosaico",
      campo: "tipo",
      campos: ["tipo"],
    },
    {
      // Como en 0km, más el auto que entrega si elige esa opción
      id: "pago",
      etiqueta: "Condiciones de operación",
      detalle: "Contado, cuotas o tu usado",
      pregunta: "¿Qué forma de compra te conviene?",
      ayuda: "Si entregás tu auto, lo tomamos como parte de pago.",
      tipo: "usado",
      campo: "pago",
      opciones: FORMAS_DE_PAGO,
      campos: ["pago", "usadoEntrega", "autoStock"],
    },
    CONTACTO,
  ],
});

/** Valores iniciales: todo vacío, nada elegido de antemano. */
export const VALORES_INICIALES = Object.freeze({
  "0km": { modelo: "", pago: "" },
  "plan-ahorro": { plan: "", cuota: "" },
  usados: { tipo: "", autoStock: "", pago: "", usadoEntrega: "" },
});

/** En qué paso está un campo (para volver a él si falla al enviar). */
export function pasoDeCampo(variante, campo) {
  return PASOS[variante].findIndex((p) => p.campos.includes(campo));
}
