import { PASOS } from "./pasos";
import { etiqueta } from "./opciones";

/**
 * Lo que ya eligió en cada paso, para mostrarlo debajo de ese paso en el
 * indicador de arriba (y tocarlo para cambiarlo). El índice es el del paso;
 * solo se muestra en los pasos ya hechos.
 */
export function respuestasPorPaso(variante, valores, opciones) {
  const [primero, segundo] = PASOS[variante];
  const lista = [etiqueta(opciones, valores[primero.campo]) || ""];

  if (segundo.campo) {
    lista.push(etiqueta(segundo.opciones, valores[segundo.campo]) || "");
  } else {
    // Usados: el segundo paso pregunta si entrega un auto.
    lista.push(
      valores.entregaUsado
        ? valores.usadoEntrega || "Entrego mi auto"
        : "Sin usado"
    );
  }
  return lista;
}
