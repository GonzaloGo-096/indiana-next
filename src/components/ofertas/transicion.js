import { flushSync } from "react-dom";

/**
 * Nombre de transición del auto elegido: lo llevan su tarjeta (paso 1) y la
 * vitrina (pasos 2 y 3), así al pasar de paso el auto "viaja" de un lugar al
 * otro en vez de desaparecer y aparecer.
 */
export const AUTO_ELEGIDO = "auto-elegido";

/**
 * Cambia de paso con una View Transition del navegador. Sin soporte (Firefox
 * viejo) o con movimiento reducido, el cambio es directo: no se pierde nada.
 */
export function conTransicion(cambio) {
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || quieto) {
    cambio();
    return;
  }
  document.startViewTransition(() => flushSync(cambio));
}
