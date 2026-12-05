/**
 * Límite de envíos por IP para el formulario de las landings.
 *
 * Vive en la memoria de cada instancia del servidor: en Vercel hay varias y se
 * reinician, así que no es un límite exacto. Alcanza para frenar a un robot
 * que manda en ráfaga desde una IP; no reemplaza un servicio anti-spam. Se
 * eligió así para no sumar un servicio externo antes de saber si hace falta.
 */

export const VENTANA_MS = 60 * 1000;
export const MAXIMO_POR_VENTANA = 5;

const intentos = new Map();

/** true si esta IP ya mandó el máximo en el último minuto (y cuenta el intento). */
export function superaLimite(ip, ahora = Date.now()) {
  const recientes = (intentos.get(ip) || []).filter(
    (t) => ahora - t < VENTANA_MS
  );
  recientes.push(ahora);
  intentos.set(ip, recientes);

  // Que el mapa no crezca sin fin con IPs que ya no vuelven.
  if (intentos.size > 5000) {
    for (const [clave, tiempos] of intentos) {
      if (tiempos.every((t) => ahora - t >= VENTANA_MS)) intentos.delete(clave);
    }
  }

  return recientes.length > MAXIMO_POR_VENTANA;
}

/** Solo para tests. */
export function reiniciarLimite() {
  intentos.clear();
}
