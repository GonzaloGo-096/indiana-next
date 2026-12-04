# Camino a seguir: diciembre 2026

Escrito el 4 de diciembre de 2026. Reemplaza la versión anterior de este archivo.
Una sesión nueva arranca leyendo esto. Para retomar: **"seguí el plan"**.

Todo lo que falta, en tres secciones:

1. **Métricas**: terminar y entregar lo que ya medimos.
2. **Marketing**: lo que pidieron Indiana y la agencia para sus campañas.
3. **Formularios y envíos**: que los datos que deja la gente lleguen a alguien (Recursos Humanos y Tecnom).

Al final está lo que queda afuera de las tres, el orden recomendado y las reglas.

---

## Dónde está cada cosa

| Qué | Dónde | Estado |
|---|---|---|
| Producción | `main` = `5e1b8fb` (3-dic); `staging` igual | Publicado |
| Actualización de Next 16.5.0 | rama local `chore/actualizar-next` (`3d5ffdc`) | Probada. Sin subir |
| Envío del formulario de empleo | rama remota `feat/careers-envio-real` (`7a6e526`, 24-sep) | Hecha. 88 commits atrás de `main` |
| Origen en el WhatsApp | rama local `feat/origen-en-whatsapp` (`6681f88`) | Apagada. Sin subir |
| Registro de la salida | `docs/analytics/salida-a-produccion.md` | Cambios sin commit |
| Guía del tablero | `docs/analytics/guia-tablero.md` | Borrador sin commit |
| Análisis de las landings | `docs/landings-ofertas.md` | Sin commit |
| Tablero | Looker, la copia (identificador en la memoria `ids-tablero`) | 8 hojas revisadas |

La PC se apagó de golpe el 3-dic (cuarta vez en 90 días). Lo que no está en GitHub existe solo en esta PC.

---

## 1. Métricas

**Objetivo:** cerrar la medición y entregarle el tablero a Indiana.
Es la sección más avanzada. Casi todo espera respuestas cortas, no trabajo nuevo.

### Lo que falta

| # | Tarea | Quién | Espera a |
|---|---|---|---|
| 1.1 | ~~Usados con versión~~ CERRADO 4-dic: los 13 autos del stock tienen versión en su ficha | — | — |
| 1.2 | ~~Velocidad en celular~~ CERRADO 4-dic: Speed Insights celular 99 (compu 100); /usados/vehiculos 76 en celular y 84 en compu, "a mejorar" | — | — |
| 1.3 | Control del 7-dic y del 10-dic: toques de WhatsApp contra contactos | Claude | La fecha |
| 1.4 | ~~Quién lee las alertas~~ DECIDIDO 4-dic: Gonzalo, en la casilla de Peugeot Indiana. Más gente después | — | — |
| 1.5 | ~~Guía del tablero~~ HECHA 4-dic (`docs/analytics/guia-tablero.md`) | — | — |
| 1.6 | Entregar el tablero a Indiana | Claude comparte | Gonzalo define cómo se entrega |
| 1.7 | ~~Carga mensual~~ RESUELTA 4-dic: comando `control-mensual-tablero` (tiempo, velocidad y control de contactos) | — | — |
| 1.8 | Probar WhatsApp desde la app de Google en Android | Gonzalo, 5 min | Nada |

### Lo que ya está cerrado

- Las 8 hojas del tablero, revisadas contra Analytics.
- La diferencia de 14 contactos: sale casi toda de una persona, el 21-nov. Se vigila en 1.3.
- Teléfonos del pie: andan, y Analytics registra 22 toques.
- E3HDT: llegó a Analytics y a Tecnom.
- El número principal: el tablero muestra los dos, contactos (toques) y personas.
- Alertas de Analytics creadas.

### Análisis

No queda nada grande. El riesgo es que quede a medio entregar por falta de respuestas,
no por trabajo. Lo único con fecha fija son los controles del 7 y del 10.

---

## 2. Marketing

**Objetivo:** que Indiana sepa qué campaña trae cada cliente, y que la agencia tenga dónde
mandar a la gente de Google Ads.

Indiana pidió dos cosas con el mismo fondo, **saber qué trae Google**:

- **A.** Que Tecnom identifique los WhatsApp que vienen de los anuncios. Hoy figuran como "no identificado".
- **B.** Un formulario para las campañas de Google Ads: las tres landings del informe de la agencia.

Una no reemplaza a la otra: la mayoría de la gente igual va a escribir por WhatsApp.

### Lo que falta

| # | Tarea | Quién | Espera a |
|---|---|---|---|
| 2.1 | Armar las tres landings **sin envío**, en una rama, con vista previa | Claude | OK de Gonzalo |
| 2.2 | Juntar los contenidos: fotos y nombres de 3 asesores, horarios, textos | Indiana | El pedido de Gonzalo |
| 2.3 | Mostrarle la vista previa a la agencia, con lo que decidimos de su informe | Gonzalo | 2.1 |
| 2.4 | Contar cada formulario enviado en nuestro Analytics | Claude | 2.1 |
| 2.5 | Origen del WhatsApp en Tecnom: prender la rama `feat/origen-en-whatsapp` | Claude | Saber qué origen muestra Tecnom para E3HDT y el formato que lee |
| 2.6 | Campañas con nombre: vincular Google Ads con nuestro Analytics | La agencia (lo pide Gonzalo) | Nada |
| 2.7 | Que la agencia ponga etiquetas de campaña en Meta y Taboola | La agencia | Nada |
| 2.8 | Mandar los contactos al Pixel de Meta y a Google Ads | Claude programa, la agencia confirma | Que la agencia diga si lo quieren y cómo lo cuentan |
| 2.9 | Publicar las landings | Claude | Sección 3 terminada (Tecnom) y OK de Gonzalo |

### Lo que ya decidimos del informe de la agencia

No hace falta preguntarles. Se les cuenta al mostrar la vista previa:

- Email opcional.
- Cuotas: hasta $250.000, de $250.000 a $380.000, y más de $380.000.
- La lista de planes sale de la web, así no queda vieja.
- "Que me llamen" abre el formulario con "Llamada" ya elegida.

### Análisis

Armar las páginas es rápido y no depende de nadie. **Publicarlas sí depende de la sección 3**:
sin Tecnom conectado, el formulario juntaría datos que no le llegan a ningún vendedor.

Los puntos 2.6, 2.7 y 2.8 son de la agencia. Son los tres que faltan del pedido original
del cliente (4-nov). Nosotros no tocamos sus cuentas: se los recordamos y los medimos cuando estén.

---

## 3. Formularios y envíos

**Objetivo:** que todo lo que deja una persona en la web llegue a alguien.

Recursos Humanos y Tecnom van juntos porque comparten lo mismo:

- Un formulario en la web.
- Un "mensajero" en el servidor que lleva los datos a destino.
- Una cuenta o clave que tiene que dar Indiana.
- Una página de privacidad, porque se juntan datos personales.

### Lo urgente

**Hoy el formulario de "Trabajá con nosotros" muestra "¡Gracias! Tu postulación fue enviada
correctamente", pero no se manda a ningún lado.** Comprobado el 4-dic en el código de producción.
Quien se postula cree que lo hizo, y nadie recibe su CV.

Mientras no esté la cuenta de mail, hay dos salidas. Las dos se publican con OK:

- **Esconder el formulario** y poner "Mandanos tu CV a [mail de Indiana]". Necesita ese mail.
- **Dejarlo, pero que avise que no se pudo enviar**, en vez de decir que salió bien.

### Lo que falta

| # | Tarea | Quién | Espera a |
|---|---|---|---|
| 3.1 | Decidir qué se hace hoy con el formulario de empleo | Gonzalo | Nada |
| 3.2 | **Pedido a Indiana**: cuenta de mail para la web; pedirle a Tecnom el acceso; a qué vendedor va cada consulta; casilla para la copia | Gonzalo | Nada |
| 3.3 | Mandarle el mensaje a Tecnom | Gonzalo | Nada |
| 3.4 | Empleo: poner al día la rama con `main` y correr `npm run check` | Claude | Nada |
| 3.5 | Empleo: confirmar que `/jobs/apply` anda en producción | Programador del backend | La cuenta de mail |
| 3.6 | Empleo: prueba real y publicar | Gonzalo y Claude | 3.4, 3.5 y OK |
| 3.7 | Tecnom: el mensajero que lleva cada consulta, desde nuestro servidor | Claude | Credenciales de Tecnom, cargadas por Gonzalo en Vercel |
| 3.8 | Tecnom: probar en su entorno de prueba | Claude | 3.7 |
| 3.9 | Página de privacidad (hoy da 404) y enlace en el cartel de cookies | Claude escribe el borrador, Indiana lo aprueba | Nada para el borrador |
| 3.10 | Copia de respaldo por mail de cada consulta (opcional, al final) | Programador del backend | Que ande 3.6 |

### Cómo se reparte el trabajo

| Qué | Lo hace | Por qué |
|---|---|---|
| Mandar a Tecnom | Nuestra web (servidor de Vercel) | Lo controlamos, lo probamos y lo arreglamos nosotros |
| Mandar mails (empleo y copia) | El backend | Ya tiene armado el envío de mails |
| Dar claves y cuentas | Indiana | Las cuentas son de Indiana |

Las contraseñas no pasan por Claude ni por grupos de WhatsApp.
La de Tecnom la carga Gonzalo en Vercel; la del mail va directo al programador del backend.

### Análisis

Es la sección que más depende de otros: Indiana, Tecnom y el programador del backend.
Por eso los pedidos (3.2 y 3.3) van primero: las respuestas tardan días.

La privacidad no es un trámite: sin esa página, ni el formulario de empleo ni las landings
deberían juntar datos.

---

## Lo que queda afuera de las tres

| Tema | Qué | Cuándo |
|---|---|---|
| Respaldo | Subir a GitHub los documentos que solo están en esta PC | Ya, con OK |
| Next 16.5.0 | Subirlo y publicarlo, con dos OK | Un día tranquilo, después del control del 7 |
| Seguridad | Repositorio privado, segundo administrador, avisos de error (PLAN D3 a D6) | Después |
| Limpieza y backend | PLAN F y G | Después |
| Imágenes | Mirar el consumo de Cloudinary (se debía revisar el 5-nov) | 2 minutos, cuando se pueda |
| PC | Se apagó 4 veces en 90 días: temperatura, BIOS, revisión | Gonzalo |

---

## Orden recomendado

| Paso | Qué | Sección | Por qué en este orden |
|---|---|---|---|
| 1 | Subir los documentos a GitHub | Afuera | La PC se corta |
| 2 | Decidir el formulario de empleo (3.1) | 3 | Hoy engaña a quien se postula |
| 3 | Pedido a Indiana (3.2) y mensaje a Tecnom (3.3) | 3 | Las respuestas tardan días |
| 4 | Controles cortos: usados y velocidad en celular (1.1, 1.2) | 1 | Cierran lo de ayer |
| 5 | Entregar el tablero (1.5, 1.6) | 1 | Cierra métricas |
| 6 | Rama de empleo al día (3.4) y borrador de privacidad (3.9) | 3 | No dependen de nadie |
| 7 | Landings sin envío (2.1, 2.4) | 2 | Algo concreto para mostrar |
| 8 | Control del 7-dic (1.3), y después publicar Next | 1 y afuera | Fecha fija |
| 9 | Control del 10-dic (1.3) | 1 | Fecha fija |
| 10 | Tecnom, empleo y landings, a medida que lleguen las respuestas | 3 y 2 | Dependen de terceros |

---

## Reglas que siguen valiendo

- Nada a `staging` ni a `main` sin OK. Publicar se confirma aparte, siempre.
- No tocar nada de la agencia: GTM `GTM-M2J2LBRD`, Google Ads, Meta.
- No mirar fichas de clientes en Tecnom.
- Ninguna contraseña por chat.
- Antes de decir "listo": `npm run check` en verde, con la evidencia.

---

## Pedido único de mails a Indiana

Los mails aparecen en las tres secciones. En vez de pedirlos de a uno, se piden todos juntos.
Con una sola respuesta se destraban la entrega del tablero, las alertas, el formulario de empleo,
la copia de las consultas, Tecnom y dos temas de seguridad.

| # | Para qué | Qué hace falta | Sección |
|---|---|---|---|
| 1 | Ver el tablero | El mail de cada persona que lo va a mirar | 1 |
| 2 | Recibir las alertas de Analytics | Alguien que lo lea seguido | 1 |
| 3 | Que la web mande correos | Una cuenta que envía (por ejemplo postulaciones@). Los datos van directo al programador del backend | 3 |
| 4 | Recibir las postulaciones | Recursos Humanos (por ejemplo rrhh@) | 3 |
| 5 | Recibir la copia de cada consulta | Una casilla de ventas | 3 |
| 6 | Repartir las consultas en Tecnom | El usuario de Tecnom de cada vendedor o bandeja: 0km, plan de ahorro y usados | 3 |
| 7 | Avisos de error de la web | Quien se ocupe de la web | Afuera |
| 8 | Segundo administrador de Analytics y Tag Manager | Una persona de confianza de Indiana | Afuera |
