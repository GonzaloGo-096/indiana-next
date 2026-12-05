import { PASOS } from "./pasos";
import { etiqueta } from "./opciones";

/**
 * Lo que ya eligió en cada paso, para mostrarlo debajo de ese paso en el
 * indicador de arriba (y tocarlo para cambiarlo). El índice es el del paso;
 * solo se muestra en los pasos ya hechos.
 */
export function respuestasPorPaso(variante, valores, opciones) {
  const [primero, segundo] = PASOS[variante];
  // Usados desde una tarjeta del stock: el auto puntual, no "Un auto del stock"
  const elegido =
    valores[primero.campo] === "stock" && valores.autoStock
      ? valores.autoStock
      : etiqueta(opciones, valores[primero.campo]);
  return [
    elegido || "",
    etiqueta(segundo.opciones, valores[segundo.campo]) || "",
  ];
}
