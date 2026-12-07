/**
 * POST /api/ofertas/consulta: recibe el formulario de las landings de Google Ads.
 *
 * Valida con el mismo esquema que el navegador y frena robots (campo trampa y
 * límite por minuto), y la manda a Tecnom (tecnom.js). Sin las credenciales
 * de Tecnom, o si Tecnom no la acepta, responde 503: el formulario lo muestra
 * como error en vez de decir que salió bien (lo que hace el de empleo y no hay
 * que repetir).
 *
 * OFERTAS_SIMULAR_ENVIO=true responde como si hubiera salido, para mostrar la
 * página de gracias en una vista previa. Nunca en producción: ahí sería
 * descartar consultas reales diciéndole a la persona que llegaron.
 */

import { NextResponse } from "next/server";
import { ofertaSchema, VARIANTES_CON_FORMULARIO } from "@/schemas/ofertaSchema";
import { createLogger } from "@/lib/logger";
import { CAMPO_TRAMPA } from "@/components/ofertas/consulta";
import { superaLimite } from "./limite";
import { adfDeConsulta, enviarATecnom, tecnomConfigurado } from "./tecnom";

const log = createLogger("ofertas:consulta");

const NO_DISPONIBLE =
  "Ahora no pudimos recibir tu consulta. Probá de nuevo en un rato o escribinos por WhatsApp.";

function respuesta(status, body) {
  return NextResponse.json(body, { status });
}

function simulacionActiva() {
  return (
    process.env.OFERTAS_SIMULAR_ENVIO === "true" &&
    process.env.VERCEL_ENV !== "production"
  );
}

function ipDe(request) {
  return (
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "sin-ip"
  );
}

export async function POST(request) {
  if (superaLimite(ipDe(request))) {
    return respuesta(429, {
      ok: false,
      error: "Demasiados intentos. Esperá un minuto.",
    });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return respuesta(400, {
      ok: false,
      error: "No pudimos leer el formulario.",
    });
  }

  const {
    variante,
    campana,
    referencia,
    [CAMPO_TRAMPA]: trampa,
    ...campos
  } = body || {};
  if (!VARIANTES_CON_FORMULARIO.includes(variante)) {
    return respuesta(400, { ok: false, error: "Formulario desconocido." });
  }

  // Un robot llenó el campo invisible: se le contesta como si hubiera salido,
  // para que no pruebe de otra forma, y no se manda nada.
  if (trampa) {
    log.warn("Consulta descartada por el campo trampa", { variante });
    return respuesta(200, { ok: true });
  }

  const resultado = ofertaSchema(variante).safeParse(campos);
  if (!resultado.success) {
    return respuesta(400, {
      ok: false,
      error: "Revisá los datos marcados.",
      campos: resultado.error.issues.map((i) => i.path.join(".")),
    });
  }

  if (simulacionActiva()) {
    log.info("Consulta simulada (OFERTAS_SIMULAR_ENVIO)", {
      variante,
      conCampana: Boolean(campana),
    });
    return respuesta(200, { ok: true, simulado: true });
  }

  // Sin credenciales de Tecnom no hay a dónde mandarla. Se registra como
  // error para que no pase desapercibido si esto llega a producción.
  if (!tecnomConfigurado()) {
    log.error("Consulta de landing sin destino: falta conectar Tecnom", {
      variante,
    });
    return respuesta(503, { ok: false, error: NO_DISPONIBLE });
  }

  const adf = adfDeConsulta({
    variante,
    datos: resultado.data,
    campana: typeof campana === "string" ? campana : "",
    referencia,
  });
  const envio = await enviarATecnom(adf);
  if (!envio.ok) {
    // Sin datos de la persona en el registro: solo qué falló
    log.error("Tecnom no recibió la consulta de la landing", {
      variante,
      motivo: envio.motivo,
      mensaje: envio.mensaje,
    });
    return respuesta(503, { ok: false, error: NO_DISPONIBLE });
  }
  log.info("Consulta de landing en Tecnom", { variante, id: envio.id });
  return respuesta(200, { ok: true });
}
