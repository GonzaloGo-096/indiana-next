/** Lo que comparten el formulario de las landings y la ruta que lo recibe. */

export const ENDPOINT_CONSULTA = "/api/ofertas/consulta";

/** Campo invisible para personas: si llega lleno, lo completó un robot. */
export const CAMPO_TRAMPA = "sitio_web";

/**
 * Dónde queda, solo en esta pestaña, lo que muestra la página de gracias
 * (nombre, medio y a dónde lo contactan). Se borra apenas se muestra: al
 * recargar o entrar directo, la página muestra el mensaje general.
 */
export const CLAVE_GRACIAS = "indiana_oferta_gracias";
