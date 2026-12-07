/**
 * Envío de las consultas de las landings a Tecnom (el CRM de Indiana).
 *
 * Formato: ADF en JSON, POST con Basic Auth (ayuda oficial de Tecnom,
 * "Integración de leads vía API REST", leída el 5-dic-2026). Responde 201
 * con { id } si la crea, 400 con { Message, ModelState } si la rechaza. El
 * servidor real (7-dic-2026) contesta en cambio el formato problem+json de
 * ASP.NET: { title, errors }. Se leen los dos.
 *
 * Se prende con tres variables de servidor (nunca NEXT_PUBLIC):
 *   TECNOM_URL      https://<id>.tecnomcrm.com/api/v1/webconnector/consultas/adf
 *                   (para probar: https://test-<id>.tecnomcrm.com/...)
 *   TECNOM_USUARIO  el usuario de API que crea Tecnom para la web
 *   TECNOM_CLAVE    su contraseña
 * Sin las tres, la ruta sigue respondiendo 503: nunca dice "ok" a una
 * consulta que no llegó.
 *
 * El vendedor no se manda: lo asignan las reglas "Web [Form. Leads-...]" del
 * CRM, que buscan el origen (provider.name, ver `origenTecnom` en
 * variantes.js). La campaña (utm, gclid) va en el comentario, porque el ADF
 * no tiene campos para eso, y utm_campaign también en provider.service.
 */

import { getVariante } from "@/components/ofertas/variantes";
import {
  MEDIOS,
  MODELOS_0KM,
  FORMAS_DE_PAGO,
  PLANES,
  CUOTAS,
  TIPOS_DE_USADO,
  etiqueta,
} from "@/components/ofertas/opciones";

const ESPERA_MAXIMA_MS = 10_000;

export function tecnomConfigurado(env = process.env) {
  return Boolean(env.TECNOM_URL && env.TECNOM_USUARIO && env.TECNOM_CLAVE);
}

/** "Peugeot 2008" → "2008": la marca va aparte en el ADF. */
function sinMarca(texto) {
  return String(texto).replace(/^Peugeot\s+/i, "");
}

const NO_SE = "no-se";

/** Las líneas propias de cada landing, como las va a leer el vendedor. */
function lineasDeVariante(variante, d) {
  if (variante === "0km") {
    return [
      ["Modelo", etiqueta(MODELOS_0KM, d.modelo)],
      ["Forma de compra", etiqueta(FORMAS_DE_PAGO, d.pago)],
    ];
  }
  if (variante === "plan-ahorro") {
    return [
      ["Plan", etiqueta(PLANES, d.plan)],
      ["Cuota que le queda cómoda", etiqueta(CUOTAS, d.cuota)],
    ];
  }
  return [
    [
      "Busca",
      d.tipo === "stock" ? d.autoStock : etiqueta(TIPOS_DE_USADO, d.tipo),
    ],
    ["Forma de compra", etiqueta(FORMAS_DE_PAGO, d.pago)],
    ["Auto que entrega", d.usadoEntrega],
  ];
}

/** El vehículo de interés, solo cuando se sabe cuál es (Peugeot nuevo). */
function vehiculos(variante, d) {
  const elegido =
    variante === "0km"
      ? { valor: d.modelo, lista: MODELOS_0KM }
      : variante === "plan-ahorro"
        ? { valor: d.plan, lista: PLANES }
        : null;
  if (!elegido || !elegido.valor || elegido.valor === NO_SE) return [];
  return [
    {
      make: "Peugeot",
      model: sinMarca(etiqueta(elegido.lista, elegido.valor)),
      status: "new",
      interest: "buy",
    },
  ];
}

/**
 * La consulta en formato ADF. `datos` ya pasó por ofertaSchema; `campana` es
 * el texto "utm_source=...&gclid=..." (campana.js).
 */
// El código de leadRef.js: 5 letras y números sin 0/O ni 1/I/L. Cualquier
// otra cosa no se manda (llega del navegador, no se confía en ella).
const REFERENCIA = /^[A-HJKMNP-Z2-9]{5}$/;

export function adfDeConsulta({
  variante,
  datos,
  campana = "",
  referencia = "",
  ahora = new Date(),
}) {
  const v = getVariante(variante);
  const params = new URLSearchParams(campana);

  const lineas = [
    [`Landing ${v.nombre}`, "formulario de la web (Google Ads)"],
    ...lineasDeVariante(variante, datos),
    ["Prefiere que lo contacten por", etiqueta(MEDIOS, datos.medio)],
    ["Campaña", campana],
    // Cruza esta consulta con su visita en GA4 (lead_ref), como los WhatsApp
    ["Ref. web", REFERENCIA.test(String(referencia)) ? referencia : ""],
  ].filter(([, valor]) => valor);

  const contacto = {
    primarycontact: true,
    names: [{ part: "first", value: datos.nombre }],
    phones: [{ type: "cellphone", value: datos.celular.replace(/\D/g, "") }],
  };
  if (datos.email) contacto.emails = [{ value: datos.email }];

  return {
    prospect: {
      requestdate: ahora.toISOString(),
      customer: {
        contacts: [contacto],
        comments: lineas.map(([k, val]) => `${k}: ${val}`).join("\n"),
      },
      vehicles: vehiculos(variante, datos),
      provider: {
        name: { value: v.origenTecnom },
        service: params.get("utm_campaign") || `Landing ${v.nombre}`,
      },
    },
  };
}

/**
 * El Message de un rechazo, para el registro. Tecnom podría repetir ahí lo
 * que recibió: se tapan mails y números largos antes de guardarlo.
 */
export function mensajeSinDatos(texto) {
  if (typeof texto !== "string" || !texto) return "";
  return texto
    .replace(/\S+@\S+/g, "[mail]")
    .replace(/\d{6,}/g, "[número]")
    .slice(0, 160);
}

/**
 * Manda la consulta. Devuelve { ok: true, id } o { ok: false, motivo }.
 * `motivo` no lleva datos de la persona: se puede registrar tal cual.
 */
export async function enviarATecnom(
  adf,
  { env = process.env, fetcher = fetch } = {}
) {
  const credencial = Buffer.from(
    `${env.TECNOM_USUARIO}:${env.TECNOM_CLAVE}`
  ).toString("base64");
  let res;
  try {
    res = await fetcher(env.TECNOM_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Basic ${credencial}`,
      },
      body: JSON.stringify(adf),
      signal: AbortSignal.timeout(ESPERA_MAXIMA_MS),
    });
  } catch (error) {
    return {
      ok: false,
      motivo: `sin respuesta de Tecnom (${error?.name || "error"})`,
    };
  }

  const cuerpo = await res.json().catch(() => null);
  if (res.status === 201 || res.status === 200) {
    return { ok: true, id: cuerpo?.id ?? null };
  }
  // ModelState o errors dicen qué campo falló ("dto.prospect..."), sin valores
  const campos = Object.keys(cuerpo?.ModelState || cuerpo?.errors || {}).join(
    ", "
  );
  return {
    ok: false,
    motivo: `Tecnom respondió ${res.status}${campos ? ` (${campos})` : ""}`,
    mensaje: mensajeSinDatos(cuerpo?.Message || cuerpo?.title),
  };
}
