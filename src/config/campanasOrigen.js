/**
 * Código corto de cada campaña, el que lee Tecnom en el mensaje de WhatsApp.
 *
 * La clave es el utm_campaign tal como lo pone la agencia en el link, en
 * minúsculas. El código tiene que ser el mismo que la regla cargada en Tecnom:
 * si se cambia acá y no allá, el interesado vuelve a quedar sin identificar.
 *
 * Falta la lista de la agencia: mientras esté vacía sale solo el código
 * general del canal.
 */
export const CANALES = {
  google: { general: "G", campanas: {} },
  meta: { general: "M", campanas: {} },
};
