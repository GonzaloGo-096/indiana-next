/**
 * El formulario de las landings, partido en 3 pasos: primero lo que le
 * interesa a la persona y al final sus datos (Polestar, Porsche y Tesla lo
 * hacen así; investigación del 4-dic-2026).
 *
 * Los datos que se piden son exactamente los del esquema (ofertaSchema): solo
 * cambia el orden. `campos` son los que se validan antes de pasar al siguiente.
 */

import { FORMAS_DE_PAGO, CUOTAS } from "./opciones";

const CONTACTO = Object.freeze({
  id: "contacto",
  pregunta: "Somos Indiana. ¿Y vos?",
  ayuda: "Te contactamos por el medio que elijas, en horario comercial.",
  tipo: "contacto",
  campos: ["nombre", "celular", "medio", "email"],
});

export const PASOS = Object.freeze({
  "0km": [
    {
      id: "modelo",
      pregunta: "¿Qué Peugeot te interesa?",
      tipo: "mosaico",
      campo: "modelo",
      campos: ["modelo"],
    },
    {
      id: "pago",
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
      pregunta: "¿Qué plan te interesa?",
      tipo: "mosaico",
      campo: "plan",
      campos: ["plan"],
    },
    {
      id: "cuota",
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
      pregunta: "¿Qué tipo de auto buscás?",
      tipo: "mosaico",
      campo: "tipo",
      campos: ["tipo"],
    },
    {
      id: "entrega",
      pregunta: "¿Tenés un auto para entregar?",
      ayuda: "Lo tomamos como parte de pago.",
      tipo: "usado",
      campos: ["autoStock", "entregaUsado", "usadoEntrega"],
    },
    CONTACTO,
  ],
});

/** Valores iniciales: todo vacío, nada elegido de antemano. */
export const VALORES_INICIALES = Object.freeze({
  "0km": { modelo: "", pago: "" },
  "plan-ahorro": { plan: "", cuota: "" },
  usados: { tipo: "", autoStock: "", entregaUsado: false, usadoEntrega: "" },
});

/** En qué paso está un campo (para volver a él si falla al enviar). */
export function pasoDeCampo(variante, campo) {
  return PASOS[variante].findIndex((p) => p.campos.includes(campo));
}
