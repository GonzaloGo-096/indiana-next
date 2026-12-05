import { flushSync } from "react-dom";

/**
 * Nombre de transición del auto elegido: lo llevan su tarjeta (paso 1) y la
 * vitrina (pasos 2 y 3), así al pasar de paso el auto "viaja" de un lugar al
 * otro en vez de desaparecer y aparecer.
 */
export const AUTO_ELEGIDO = "auto-elegido";

export function movimientoReducido() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Cambia de paso con una View Transition del navegador, en la que solo viaja
 * el auto. La raíz de la página no se fotografía (view-transition-name: none
 * mientras dura): si se fotografiara, toda la página se fundiría de una
 * imagen a otra y se vería como si se recargara. Así el resto cambia en vivo,
 * con sus propias animaciones de salida y entrada (Pasos.module.css).
 *
 * Sin soporte (Firefox viejo) o con movimiento reducido, el cambio es directo.
 */
export function conTransicion(cambio) {
  if (!document.startViewTransition || movimientoReducido()) {
    cambio();
    return;
  }
  const raiz = document.documentElement;
  raiz.style.viewTransitionName = "none";
  const restaurar = () => {
    raiz.style.viewTransitionName = "";
  };
  const transicion = document.startViewTransition(() => flushSync(cambio));
  // Termine bien o se saltee (otra transición la interrumpe), la raíz vuelve
  // a como estaba; el cambio de paso ya se aplicó en los dos casos.
  transicion.finished.then(restaurar, restaurar);
}
