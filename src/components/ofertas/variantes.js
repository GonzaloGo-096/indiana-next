/**
 * Contenido de las landings de Google Ads (/ofertas/...), una por variante.
 *
 * Sale del informe de la agencia ("Landing_Ideas borrador_Indiana", 4-dic-2026,
 * ver docs/landings-ofertas.md). Lo que el informe marcó como pendiente
 * (beneficios, preguntas, botones) tiene acá un valor por defecto, para
 * mostrarlo en la vista previa y cambiarlo cuando lo definan.
 *
 * `origenTecnom` es el sello con el que la consulta entra a Tecnom: tiene que
 * contener "Form. Leads-0KM" (o -Planes, -Usados), que es lo que buscan las
 * reglas "Web [Form. Leads-...]" ya armadas en el CRM. Cambiarlo sin cambiar
 * la regla deja las consultas sin vendedor.
 */

const SEDE_SAN_MIGUEL = {
  nombre: "San Miguel de Tucumán",
  direccion: "Salta 160, San Miguel de Tucumán",
};

const SEDE_YERBA_BUENA = {
  nombre: "Yerba Buena",
  direccion: "Av. Aconquija y Bascary, Yerba Buena",
};

const SEDE_USADOS = {
  nombre: "Usados, San Miguel de Tucumán",
  direccion: "Santa Fe 2145, San Miguel de Tucumán",
};

// Teléfonos e Instagram: los mismos del pie del sitio (layout/Footer/footerConfig.js).
// `horario`: el de atención TELEFÓNICA, tal como se lee en el cierre
// ("Atendemos en horario comercial, de corrido"). Sin días ni horas exactas
// hasta que Indiana los pase (15-dic-2026).
const CONTACTO_PEUGEOT = Object.freeze({
  telefono: "(0381) 421-2000",
  instagram: "peugeotindiana",
  horario: "en horario comercial, de corrido",
});

const CONTACTO_USADOS = Object.freeze({
  telefono: "(0381) 231-3107",
  instagram: "usadosindiana",
  horario: "en horario comercial, de corrido",
});

const PREGUNTA_RESPUESTA = {
  pregunta: "¿Cuánto tardan en responderme?",
  respuesta:
    "Un asesor te contacta en horario comercial, por el medio que elegiste en el formulario.",
};

export const VARIANTES = Object.freeze({
  "0km": {
    slug: "0km",
    nombre: "0 km",
    origenTecnom: "Web Indiana | Form. Leads-0KM",
    whatsappMensaje: "Hola, dejé mis datos en la web por un 0km",
    // Página de gracias: el globo del chat de ejemplo y el paso "Coordinamos"
    gracias: {
      chat: "Te paso precio y financiación del modelo que elegiste.",
      coordinamos: "Propuesta, visita o test drive, a tu ritmo.",
      cita: "Test drive",
    },
    titulo: "Pedí tu cotización",
    // Título en dos tamaños: lo que se pide, grande; la promesa, más chica
    subtitulo: "Contanos qué modelo buscás",
    complemento: "y te asesoramos personalmente",
    // La bajada y la flecha cuentan qué pasa después: unas preguntas y un
    // asesor que acompaña. Sin "dejanos tus datos": el formulario se
    // presenta como el comienzo de una charla, no como un trámite.
    bajada:
      "Elegís el modelo y la forma de compra, y un asesor de Indiana te contacta por WhatsApp, llamada o mail.",
    destacado: "un asesor de Indiana te contacta",
    invitacion: "Empezar",
    invitacionDetalle: "Menos de un minuto · sin compromiso",
    boton: "Quiero que me asesoren",
    beneficios: [
      "Tomamos tu usado como parte de pago",
      "Financiación y asesoramiento en el concesionario",
      "Test drive en San Miguel o Yerba Buena",
    ],
    preguntas: [
      {
        pregunta: "¿Puedo entregar mi usado?",
        respuesta: "Sí. Un asesor lo tasa y lo tomamos como parte de pago.",
      },
      {
        pregunta: "¿Tienen financiación?",
        respuesta:
          "Sí. Te contamos las opciones vigentes para el modelo que elijas.",
      },
      PREGUNTA_RESPUESTA,
    ],
    sedes: [SEDE_SAN_MIGUEL, SEDE_YERBA_BUENA],
    contacto: CONTACTO_PEUGEOT,
  },
  "plan-ahorro": {
    slug: "plan-ahorro",
    nombre: "Plan de ahorro",
    origenTecnom: "Web Indiana | Form. Leads-Planes",
    whatsappMensaje: "Hola, dejé mis datos en la web por un plan de ahorro",
    gracias: {
      chat: "Te paso las cuotas del plan que elegiste.",
      coordinamos: "Propuesta o visita al concesionario, a tu ritmo.",
      cita: "Visita al concesionario",
    },
    titulo: "Consultá tu plan",
    // Mismo esquema que 0km y usados (5-dic-2026)
    subtitulo: "Contanos qué plan buscás",
    complemento: "y te asesoramos personalmente",
    bajada:
      "Elegís el plan y la cuota que te queda cómoda, y un asesor de Indiana te contacta por WhatsApp, llamada o mail.",
    destacado: "un asesor de Indiana te contacta",
    invitacion: "Empezar",
    invitacionDetalle: "Menos de un minuto · sin compromiso",
    boton: "Quiero que me asesoren",
    beneficios: [
      "Planes oficiales Peugeot Plan",
      "Adjudicación por sorteo o licitación",
      "Asesoramiento en San Miguel y Yerba Buena",
    ],
    preguntas: [
      {
        pregunta: "¿Cómo funciona un plan de ahorro?",
        respuesta:
          "Pagás el auto en cuotas mensuales y lo recibís cuando se adjudica, por sorteo o por licitación.",
      },
      {
        pregunta: "¿Puedo adelantar la adjudicación?",
        respuesta:
          "Sí, licitando. Un asesor te explica cuánto y cuándo conviene.",
      },
      PREGUNTA_RESPUESTA,
    ],
    sedes: [SEDE_SAN_MIGUEL, SEDE_YERBA_BUENA],
    contacto: CONTACTO_PEUGEOT,
  },
  usados: {
    slug: "usados",
    nombre: "Usados",
    origenTecnom: "Web Indiana | Form. Leads-Usados",
    whatsappMensaje: "Hola, dejé mis datos en la web por un usado",
    gracias: {
      chat: "Te paso los autos que tenemos de lo que buscás.",
      coordinamos: "Propuesta, visita para ver el auto o tasación del tuyo.",
      cita: "Ver el auto",
    },
    titulo: "Contanos qué buscás",
    // Mismo esquema que 0km (5-dic-2026). Sin "presupuesto": el formulario
    // no lo pregunta; lo charla el asesor.
    subtitulo: "Contanos qué auto buscás",
    complemento: "y te asesoramos personalmente",
    bajada:
      "Elegís el tipo de auto y la forma de compra, y un asesor de Indiana te contacta por WhatsApp, llamada o mail.",
    destacado: "un asesor de Indiana te contacta",
    invitacion: "Empezar",
    invitacionDetalle: "Menos de un minuto · sin compromiso",
    boton: "Quiero que me asesoren",
    beneficios: [
      "Stock multimarca actualizado",
      "Tomamos tu usado como parte de pago",
      "Te asesoramos sin compromiso",
    ],
    preguntas: [
      {
        pregunta: "¿Puedo entregar mi auto?",
        respuesta:
          "Sí. Marcalo en el formulario y un asesor te pide los datos para tasarlo.",
      },
      {
        pregunta: "¿Puedo ver el auto antes?",
        respuesta:
          "Sí. Coordinamos una visita en la sede, cuando te quede cómodo.",
      },
      PREGUNTA_RESPUESTA,
    ],
    sedes: [SEDE_USADOS, SEDE_YERBA_BUENA],
    contacto: CONTACTO_USADOS,
  },
});

/** Los 4 datos de confianza, iguales en las tres variantes. */
export const CONFIANZA = Object.freeze([
  "Concesionario oficial Peugeot",
  "2 sedes en Tucumán",
  "Usados multimarca",
  "Postventa oficial",
]);

// `escena`: la ilustración animada de cada paso (Ilustraciones.jsx). El chat
// de ejemplo y el último paso cambian por landing (pasosGracias): en usados y
// planes no hay "408" ni test drive que ofrecer.
const PASOS_GRACIAS = Object.freeze([
  {
    titulo: "Revisamos",
    texto: "Un asesor lee tu consulta y prepara la info.",
    escena: "asesor",
  },
  {
    titulo: "Te contactamos",
    texto: "Por el medio que elegiste, en horario comercial.",
    escena: "contacto",
  },
  {
    titulo: "Coordinamos",
    escena: "agenda",
  },
]);

export function pasosGracias(v) {
  const { chat, coordinamos, cita } = v.gracias;
  return [
    { ...PASOS_GRACIAS[0] },
    { ...PASOS_GRACIAS[1], chat },
    { ...PASOS_GRACIAS[2], texto: coordinamos, cita },
  ];
}

export function getVariante(slug) {
  return Object.hasOwn(VARIANTES, slug) ? VARIANTES[slug] : null;
}

export const VARIANTE_SLUGS = Object.freeze(Object.keys(VARIANTES));
