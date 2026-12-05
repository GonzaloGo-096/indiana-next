/**
 * La campaña con la que se llegó a la landing (utm_* y los códigos de clic de
 * Google), como texto "utm_source=google&gclid=...". Viaja con la consulta y
 * llega a Tecnom en el comentario: Tecnom no tiene campos propios para esto.
 *
 * Se lee de la dirección en el momento, sin guardarla: la landing es la
 * página de entrada, así que la dirección todavía la trae. Es independiente
 * del aviso de cookies porque no usa cookies ni almacenamiento.
 */

const CLAVES =
  /^(utm_(source|medium|campaign|term|content|id)|gclid|gbraid|wbraid)$/;
const MAX_LARGO = 500;

export function campanaDe(search) {
  try {
    const pares = [...new URLSearchParams(search)].filter(
      ([k, v]) => CLAVES.test(k) && v
    );
    return new URLSearchParams(pares).toString().slice(0, MAX_LARGO);
  } catch {
    return "";
  }
}
