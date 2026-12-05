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
    titulo: "Pedí tu cotización",
    subtitulo: "Tu Peugeot 0 km, con financiación a medida",
    bajada: "Te respondemos con precio, financiación y disponibilidad.",
    boton: "Solicitar asesor",
    beneficios: [
      "Tomamos tu usado como parte de pago",
      "Financiación y asesoramiento en el concesionario",
      "Test drive en San Miguel o Yerba Buena",
    ],
    tarjetasTitulo: "Elegí tu modelo",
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
  },
  "plan-ahorro": {
    slug: "plan-ahorro",
    nombre: "Plan de ahorro",
    origenTecnom: "Web Indiana | Form. Leads-Planes",
    whatsappMensaje: "Hola, dejé mis datos en la web por un plan de ahorro",
    titulo: "Consultá tu plan",
    subtitulo: "Tu Peugeot 0 km en cuotas, con Peugeot Plan",
    bajada: "Te contamos la cuota de hoy y cómo adelantar la adjudicación.",
    boton: "Quiero asesoramiento",
    beneficios: [
      "Planes oficiales Peugeot Plan",
      "Adjudicación por sorteo o licitación",
      "Asesoramiento en San Miguel y Yerba Buena",
    ],
    tarjetasTitulo: "Planes vigentes",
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
  },
  usados: {
    slug: "usados",
    nombre: "Usados",
    origenTecnom: "Web Indiana | Form. Leads-Usados",
    whatsappMensaje: "Hola, dejé mis datos en la web por un usado",
    titulo: "Contanos qué buscás",
    subtitulo: "Usados multimarca en Tucumán",
    bajada: "Te mandamos opciones del stock que encajen con tu presupuesto.",
    boton: "Quiero un asesor",
    beneficios: [
      "Stock multimarca actualizado",
      "Tomamos tu usado como parte de pago",
      "Te asesoramos sin compromiso",
    ],
    tarjetasTitulo: "Algunos autos del stock",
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
  },
});

/** Los 4 datos de confianza, iguales en las tres variantes. */
export const CONFIANZA = Object.freeze([
  "Concesionario oficial Peugeot",
  "2 sedes en Tucumán",
  "Usados multimarca",
  "Postventa oficial",
]);

export const PASOS_LANDING = Object.freeze([
  { titulo: "Completás el formulario", texto: "Te lleva menos de un minuto." },
  {
    titulo: "Un asesor te contacta",
    texto: "Por el medio que elegiste, en horario comercial.",
  },
  {
    titulo: "Coordinamos",
    texto: "Propuesta, visita o test drive, a tu ritmo.",
  },
]);

export const PASOS_GRACIAS = Object.freeze([
  {
    titulo: "Revisamos",
    texto: "Un asesor lee tu consulta y prepara la info.",
  },
  {
    titulo: "Te contactamos",
    texto: "Por el medio que elegiste, en horario comercial.",
  },
  {
    titulo: "Coordinamos",
    texto: "Propuesta, visita o test drive, a tu ritmo.",
  },
]);

export function getVariante(slug) {
  return Object.hasOwn(VARIANTES, slug) ? VARIANTES[slug] : null;
}

export const VARIANTE_SLUGS = Object.freeze(Object.keys(VARIANTES));
