# Landings de Google Ads: análisis

Borrador del 4 de diciembre de 2026. Analiza el pedido de marketing. Todavía no hay nada programado.

## 1. Qué piden

Tres páginas para la gente que toca un anuncio de Google Ads. Cada una tiene un formulario corto.
Cada contacto tiene que llegar a Tecnom con la campaña de la que vino.

| Variante | Página | Gracias |
|---|---|---|
| 0km | /ofertas/0km | /ofertas/0km/gracias |
| Plan de ahorro | /ofertas/plan-ahorro | /ofertas/plan-ahorro/gracias |
| Usados | /ofertas/usados | /ofertas/usados/gracias |

No aparecen en el menú. Se llega solo desde el anuncio.

## 2. Qué ya tiene la web y sirve

| Pieza | Dónde está | Para qué sirve acá |
|---|---|---|
| Modelos 0km | `src/data/modelos` | Lista de modelos y tarjetas de 0km |
| Planes | `src/data/planes` | Lista de planes: no hay que escribirla a mano |
| Stock de usados | catálogo del backend | Tarjetas de usados reales |
| Sedes y teléfonos | `footerConfig.js` | Direcciones; faltan los horarios |
| Campaña de entrada | `campanaEntrada.js` | Ya lee utm y gclid de la dirección |
| Aviso de cookies | `ConsentBanner` | Ya funciona en todo el sitio |
| Validación de formularios | `careersSchema.js` (zod) | Mismo método para este formulario |
| Medición propia | GA4 y el puente de `generate_lead` | Contar cada formulario enviado |

**Ningún formulario de la web manda datos hoy.** El de empleo valida, pero no envía nada a nadie
(`src/app/api/careers/route.js`, TODO). El envío hay que hacerlo desde cero.

## 3. Cómo se armaría

- **Página sin menú:** un diseño propio para `/ofertas`, fuera del diseño común.
  Tiene que seguir cargando las cookies y la medición: hoy eso viaja con el diseño común (`PublicSiteChrome`).
- **Fuera de Google:** marcadas como "no indexar" y fuera del mapa del sitio.
  Así no compiten con las páginas normales en las búsquedas. Los anuncios funcionan igual.
- **Campaña:** al entrar se leen utm y gclid de la dirección, y viajan con el formulario.
- **Envío:** el formulario manda los datos a nuestro servidor, y el servidor los pasa a Tecnom.
  Las claves de Tecnom nunca están en el navegador.
- **Si Tecnom falla:** el contacto no se puede perder. Hace falta una copia de respaldo, por ejemplo un mail.
  Hoy no hay ningún servicio de mail instalado: es una decisión pendiente.
- **Spam:** un campo invisible para robots y un límite de envíos por minuto. Sin captcha.
- **Página de gracias:** el nombre se guarda solo en esa pestaña, nunca en la dirección.
  Si se recarga o se entra directo, muestra el mensaje general.
- **Medición propia:** un evento en nuestro GA4 solo cuando el envío salió bien.
- **Medición de la agencia:** su GTM ya se carga en todas las páginas del sitio.
  No hay que pegar códigos. Si cuentan la visita a "gracias", una recarga cuenta doble: avisarles.

## 4. Lo que frena

1. **Tecnom.** Ya se sabe cómo recibe los datos. Faltan las credenciales de Indiana (ver punto 6).
2. **La página de privacidad da error 404.** El formulario junta datos personales (Ley 25.326), así que necesita
   la página y el texto de aviso antes de publicar.
3. **Contenido:** fotos y nombres de los asesores, horarios, los 4 datos de confianza,
   las respuestas de las preguntas frecuentes, títulos y beneficios de cada variante.

## 5. Lo que hay que aclarar con la agencia

| Tema | Problema | Propuesta |
|---|---|---|
| Email | Es obligatorio, pero "Mail" figura con dudas como medio de contacto | Opcional; obligatorio solo si eligen "Mail" |
| Cuotas | "Hasta 250.000", "desde 250.000" y "desde 380.000" se pisan | Hasta 250.000 · 250.000 a 380.000 · más de 380.000 |
| Planes | La lista está escrita a mano y va a quedar vieja | Sacarla de los planes de la web |
| "Un auto puntual del stock" | No dice cuál auto | Si viene de una tarjeta, completarlo solo; si no, un campo de texto |
| Usados | El texto habla de presupuesto, pero no hay campo | Agregarlo o cambiar el texto |
| "Que me llamen" | No dice qué hace | Abrir el formulario con "Llamada" elegida |
| Botón del celular | "Botón de contacto": ¿WhatsApp o formulario? | Definir |
| WhatsApp en "gracias" | La misma persona puede contar dos veces | Medirlo aparte |
| Apellido | En el pie se había pedido; acá no está | Confirmar |
| Medición | ¿Qué miden en "gracias"? | Que lo digan antes de publicar |

## 6. Tecnom: cómo recibe los contactos

Según su ayuda, leída el 4-dic-2026
([integración de leads vía API REST](https://intercom.help/tecnom/es/articles/13230387-integracion-de-leads-via-api-rest)):

- Cada contacto se manda a una dirección propia de Indiana: `https://<indiana>.tecnomcrm.com/api/v1/webconnector/consultas/adf`.
- Formato JSON (estándar ADF), con usuario y contraseña.
- Datos: nombre y apellido, celular, email, marca y modelo, nuevo o usado, comentario.
- **Origen:** campo libre (`provider.name`), por ejemplo "Web Indiana - Google Ads". `provider.service` sirve para la campaña.
- No hay campos para utm ni gclid: van en el comentario.
- Hay entorno de prueba: `test-<indiana>.tecnomcrm.com`.
- Si sale bien responde 201 con el número de consulta. Si falla, 400 con el motivo. Avisa si el contacto está repetido.

**Lo único que falta, y solo Tecnom se lo da a Indiana (soporte@tecnom.com.ar):**

1. Usuario y contraseña de API.
2. La dirección propia de Indiana en Tecnom.
3. Acceso al entorno de prueba.
4. Qué vendedor o bandeja recibe cada variante (0km, planes, usados). Esto lo decide Indiana.

La contraseña va directo a Vercel, nunca por chat.

## 7. Orden recomendado

1. Armar las páginas en una rama, sin envío, con vista previa para revisarlas con Indiana y la agencia.
2. Arreglar la página de privacidad.
3. Cuando Tecnom responda, conectar el envío y probarlo en su entorno de prueba.
4. Prueba real completa: anuncio, formulario, Tecnom y vendedor.
5. Publicar con el OK de Gonzalo.

## Fuentes

- [Tecnom: integrar leads por API REST](https://ayuda.tecnom.cloud/hc/es/articles/360009063493--C%C3%B3mo-integrar-leads-digitales-con-Tecnom-Nubux-a-trav%C3%A9s-de-la-API-Rest)
- [Tecnom: tipos de ingreso de leads al CRM](https://ayuda.tecnom.cloud/hc/es/articles/4795103955611-Tipos-de-ingreso-de-leads-al-CRM)
- [Tecnom: CRM con IA para leads y WhatsApp](https://tecnom.ai/blog/crm-automotriz-con-ia-para-leads-y-whatsapp)
