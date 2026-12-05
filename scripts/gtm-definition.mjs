/**
 * Definición de NUESTRO contenedor GTM-TPJCFTBB. Es la fuente de verdad de lo
 * que tiene que haber en GTM; `gtm-container.mjs` la escribe en
 * docs/analytics/gtm-medicion-simple.json para importarla (T13).
 *
 * El test src/lib/analytics/__tests__/contrato-gtm.test.jsx compara esto con
 * lo que el código realmente manda: un evento nuevo en events.js sin etiqueta
 * acá, o un parámetro que el código manda y GTM no lee, hace fallar el check.
 *
 * No toca el contenedor de la agencia (GTM-M2J2LBRD).
 */

const ACCOUNT = "6351586507";
const CONTAINER = "250370263";
export const GA4 = "G-9HJ64VGVLH";
const INITIALIZATION_ALL_PAGES = "2147479573"; // activador integrado de GTM

/** Evento → parámetros que GTM lee del dataLayer y manda a GA4 con el mismo nombre. */
export const CONTRATO = Object.freeze({
  page_view: ["location", "page_location", "page_title"],
  view_item: ["location", "item_id", "item_name", "item_category"],
  whatsapp_click: ["location", "component_id", "lead_ref", "item_id", "item_name", "item_category"],
  phone_click: ["location", "component_id"],
  view_search_results: ["location", "results_count", "filters_count", "marca"],
  form_submit: ["location", "form_id", "lead_ref", "item_id", "item_name", "item_category"],
  form_step: ["location", "form_id", "step_number", "step_name"],
  form_error: ["location", "form_id", "error_type"],
});

/**
 * Marca de prueba que empuja gtmLoader.js fuera de producción. GTM la manda a
 * GA4 como `debug_mode` en la etiqueta de Google y en cada evento: así se ve en
 * DebugView y el filtro "tráfico de desarrolladores" la deja fuera de los
 * informes. En producción no se empuja, la variable queda indefinida y GTM no
 * manda el parámetro (GA4 toma CUALQUIER valor de debug_mode como prueba).
 */
export const MARCA_PRUEBA = "analytics_test";

/**
 * Puente de transición (decisión del 2026-10-07): GTM sigue mandando
 * `generate_lead` en cada contacto para que el tablero viejo de Looker
 * ("Leads" = eventos generate_lead) siga funcionando y `generate_lead` siga
 * siendo el ÚNICO evento clave. Disparadores: WhatsApp, teléfono, la
 * postulación a empleo y el envío de las landings /ofertas (5-dic-2026).
 */
export const PUENTE = Object.freeze({
  evento: "generate_lead",
  // "evento" o "evento:form_id". Los form_id tienen que ser los de FORM_IDS en
  // src/lib/analytics/events.js (el test de contrato lo compara).
  disparadores: [
    "whatsapp_click",
    "phone_click",
    "form_submit:careers",
    "form_submit:oferta-0km",
    "form_submit:oferta-plan-ahorro",
    "form_submit:oferta-usados",
  ],
  parametros: ["location", "component_id", "lead_ref", "item_id", "item_name", "item_category", "form_id"],
  leadSource: { whatsapp_click: "whatsapp", phone_click: "phone", form_submit: "form" },
});

const base = { accountId: ACCOUNT, containerId: CONTAINER };
const T = (key, value) => ({ type: "TEMPLATE", key, value });
const fila = (parametro, valor) => ({ type: "MAP", map: [T("parameter", parametro), T("parameterValue", valor)] });
const consent = { consentStatus: "NOT_SET" };

/**
 * Versión 11 (publicada el 2026-11-04): la etiqueta de Ads de la agencia
 * (GTM-M2J2LBRD) genera eventos automáticos de gtag con estos mismos nombres,
 * y nuestros activadores los contaban como propios (navegación interna 2 veces,
 * formularios ajenos como postulación). Los de gtag traen eventModel y los
 * nuestros no: el activador exige que esté vacío.
 */
const EVENTOS_COMO_LOS_DE_GTAG = new Set(["page_view", "form_submit", "view_search_results"]);
const sinEventoDeGtag = { type: "EQUALS", parameter: [T("arg0", "{{DLV - eventModel}}"), T("arg1", "undefined")] };
const filtroGtag = (ev) => (EVENTOS_COMO_LOS_DE_GTAG.has(ev) ? [sinEventoDeGtag] : []);

export function buildContainer({ exportTime = "2026-10-07 00:00:00" } = {}) {
  const eventos = Object.keys(CONTRATO);
  const leidos = [...new Set([...Object.values(CONTRATO).flat(), ...PUENTE.parametros])];
  // Los ids son por posición. En la versión publicada la marca de prueba es la
  // 13.ª (id 112): los parámetros nuevos van después, para que GTM no vea
  // cambiar el id de una variable que ya existe al importar.
  const nombres = [...leidos.slice(0, 12), MARCA_PRUEBA, ...leidos.slice(12)];

  const variable = [
    ...nombres.map((name, i) => ({
      ...base,
      variableId: String(100 + i),
      name: `DLV - ${name}`,
      type: "v",
      parameter: [
        { type: "INTEGER", key: "dataLayerVersion", value: "2" },
        { type: "BOOLEAN", key: "setDefaultValue", value: "false" },
        T("name", name),
      ],
    })),
    {
      ...base,
      variableId: "191",
      name: "DLV - eventModel",
      type: "v",
      parameter: [{ type: "INTEGER", key: "dataLayerVersion", value: "2" }, T("name", "eventModel")],
    },
    {
      ...base,
      variableId: "190",
      name: "Lead source (puente)",
      type: "smm",
      parameter: [
        { type: "BOOLEAN", key: "setDefaultValue", value: "false" },
        // En un campo de variable GTM solo reconoce la integrada por su nombre visible
        // ({{Event}}); {{_event}} vale únicamente en los filtros de los activadores.
        T("input", "{{Event}}"),
        {
          type: "LIST",
          key: "map",
          list: Object.entries(PUENTE.leadSource).map(([k, v]) => ({ type: "MAP", map: [T("key", k), T("value", v)] })),
        },
      ],
    },
  ];

  const trigger = [
    ...eventos.map((ev, i) => ({
      ...base,
      triggerId: String(200 + i),
      name: `CE - ${ev}`,
      type: "CUSTOM_EVENT",
      customEventFilter: [{ type: "EQUALS", parameter: [T("arg0", "{{_event}}"), T("arg1", ev)] }],
      ...(filtroGtag(ev).length && { filter: filtroGtag(ev) }),
    })),
    // Disparadores del puente filtrados por form_id ("form_submit:careers").
    ...PUENTE.disparadores
      .filter((d) => d.includes(":"))
      .map((d, i) => {
        const [ev, formId] = d.split(":");
        return {
          ...base,
          triggerId: String(290 + i),
          name: `CE - ${ev} (${formId === "careers" ? "empleo" : formId})`,
          type: "CUSTOM_EVENT",
          customEventFilter: [{ type: "EQUALS", parameter: [T("arg0", "{{_event}}"), T("arg1", ev)] }],
          filter: [{ type: "EQUALS", parameter: [T("arg0", "{{DLV - form_id}}"), T("arg1", formId)] }, ...filtroGtag(ev)],
        };
      }),
  ];
  const triggerDe = (ev) => trigger.find((t) => t.name === `CE - ${ev}`).triggerId;
  const triggerDelPuente = (d) => {
    if (!d.includes(":")) return triggerDe(d);
    const [ev, formId] = d.split(":");
    return trigger.find((t) => t.filter && t.customEventFilter[0].parameter[1].value === ev && t.filter[0].parameter[1].value === formId).triggerId;
  };

  const debug = fila("debug_mode", `{{DLV - ${MARCA_PRUEBA}}}`);
  const eventTag = (tagId, name, eventName, params, firingTriggerId, extra = []) => ({
    ...base,
    tagId,
    name,
    type: "gaawe",
    parameter: [
      { type: "BOOLEAN", key: "sendEcommerceData", value: "false" },
      T("eventName", eventName),
      { type: "LIST", key: "eventSettingsTable", list: [...params.map((p) => fila(p, `{{DLV - ${p}}}`)), ...extra, debug] },
      T("measurementIdOverride", GA4),
    ],
    firingTriggerId,
    tagFiringOption: "ONCE_PER_EVENT",
    consentSettings: consent,
  });

  const tag = [
    {
      ...base,
      tagId: "1",
      name: "GA4 - Base",
      type: "googtag",
      parameter: [
        T("tagId", GA4),
        {
          // send_page_view apagado a propósito: las visitas las manda el sitio
          // (PageViewTracker), también al navegar sin recargar. Prendido, la
          // primera se cuenta doble.
          type: "LIST",
          key: "configSettingsTable",
          list: [fila("send_page_view", "false"), debug],
        },
      ],
      firingTriggerId: [INITIALIZATION_ALL_PAGES],
      tagFiringOption: "ONCE_PER_EVENT",
      consentSettings: consent,
    },
    ...eventos.map((ev, i) => eventTag(String(300 + i), `GA4 - Event - ${ev}`, ev, CONTRATO[ev], [triggerDe(ev)])),
    eventTag(
      "390",
      "GA4 - Event - generate_lead (puente, se borra en Fase 7)",
      PUENTE.evento,
      PUENTE.parametros,
      PUENTE.disparadores.map(triggerDelPuente),
      [fila("lead_source", "{{Lead source (puente)}}")],
    ),
  ];

  return {
    exportFormatVersion: 2,
    exportTime,
    containerVersion: {
      path: `accounts/${ACCOUNT}/containers/${CONTAINER}/versions/0`,
      ...base,
      containerVersionId: "0",
      container: { path: `accounts/${ACCOUNT}/containers/${CONTAINER}`, ...base, name: "www.indiana.com.ar", publicId: "GTM-TPJCFTBB", usageContext: ["WEB"] },
      tag,
      trigger,
      variable,
      builtInVariable: [
        { ...base, type: "PAGE_URL", name: "Page URL" },
        { ...base, type: "PAGE_HOSTNAME", name: "Page Hostname" },
        { ...base, type: "PAGE_PATH", name: "Page Path" },
        { ...base, type: "REFERRER", name: "Referrer" },
        { ...base, type: "EVENT", name: "Event" },
      ],
    },
  };
}
