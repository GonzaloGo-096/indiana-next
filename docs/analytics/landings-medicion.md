# Medición de las landings /ofertas

Qué se mide en los formularios de `/ofertas/0km`, `/ofertas/plan-ahorro` y `/ofertas/usados`,
y qué hay que cliquear en GTM y GA4 para que llegue. Código: `src/components/ofertas/medicion.js`.

## Qué sale del sitio

| Momento | Evento | Parámetros |
| --- | --- | --- |
| Entra a la landing | `page_view` | `location = ofertas` |
| Completa el paso 1 (modelo, plan o tipo) | `form_step` | `form_id`, `step_number = 1`, `step_name` |
| Completa el paso 2 (forma de compra o cuota) | `form_step` | `step_number = 2` |
| La consulta llegó a Tecnom | `form_submit` → GTM suma `generate_lead` (`lead_source = form`) | `form_id`, `lead_ref`, `item_*` |
| La consulta NO llegó | `form_error` | `form_id`, `error_type` |
| Página de gracias | `page_view` | `location = ofertas` |

- `form_id`: `oferta-0km`, `oferta-plan-ahorro`, `oferta-usados`.
- Cada paso se cuenta **una vez por visita**: volver atrás y avanzar no suma.
- `form_submit` sale **solo** cuando el servidor confirmó. Un robot que llena el campo
  trampa recibe "ok", pero no se cuenta.
- `lead_ref` (solo con la medición aceptada) es el mismo código que llega a Tecnom en el
  comentario, "Ref. web K7Q2M". Así se busca en GA4 la visita de una consulta del CRM: de qué
  campaña, anuncio y modelo vino.
- Nunca viaja nombre, celular ni email (lo cubren tests y se comprobó en el navegador el 5-dic).
- La campaña (utm, gclid) no hace falta mandarla: GA4 la toma sola de la visita.

## Estado (5-dic-2026)

- **GTM v12 publicada** ("v12 landings-ofertas 2026-12-05"). Para volver: publicar la v11.
- Probado con el GTM publicado, desde localhost: llegan a GA4 `page_view` (uno por página), `form_step` 1 y 2,
  `form_submit` con `lead_ref` y modelo, y `generate_lead` (`lead_source = form`, marcado como conversión). Sin datos personales.
- Las 4 dimensiones de GA4 están creadas.
- Embudo en GA4 → Explorar → **"Embudo landings /ofertas"**, con 3 pasos: entra a `/ofertas/` → `form_step` → `form_submit`.
  Todavía sin filtros por `step_number` ni `form_id`: GA4 no los ofrece hasta procesar los primeros datos (24–48 h).
  Después: separar el paso 1 del paso 2 y desglosar por **Formulario** y **Campaña de la sesión**.
- Tablero de Looker: recién con unos días de visitas reales (las landings tienen que estar en producción).

## Qué cliquear (referencia de cómo se hizo)

### 1. GTM (nuestro contenedor GTM-TPJCFTBB, nunca el de la agencia)

1. Espacio de trabajo **"landings-ofertas"** (creado el 5-dic; "medicion-simple" se cerró al publicar la v11) → Administrar → Importar contenedor.
2. Archivo `docs/analytics/gtm-medicion-simple.json`, **Sobrescribir**.
3. Al revisar (5-dic, sobre la v11): 13 añadidos y 3 "eliminados". Los eliminados son 2 etiquetas que se reemplazan (form_submit y el puente) y la variable eventModel, que vuelve igual con otro número interno. Los activadores con el filtro de la v11 no aparecen: quedan idénticos.
   - Nuevas: 3 variables (`step_number`, `step_name`, `error_type`), 5 activadores
     (`form_step`, `form_error`, `form_submit` de las 3 landings) y 2 etiquetas (`form_step`, `form_error`).
   - Modificadas: la etiqueta de `form_submit` (lleva `lead_ref` y el modelo) y el puente
     `generate_lead`, que ahora también se dispara con las landings.
   - Si borra algo distinto de esos 3, **no publicar**: avisar.
4. Vista previa en `localhost:3000/ofertas/0km`, con `NEXT_PUBLIC_ANALYTICS_TEST=true`. Hacer una
   consulta y ver en DebugView: `form_step` ×2, `form_submit` y `generate_lead`.
5. Publicar con el nombre "landings ofertas: embudo del formulario".

### 2. GA4: dimensiones personalizadas (Administrar → Definiciones personalizadas)

Alcance **evento**, una por parámetro:

| Nombre | Parámetro |
| --- | --- |
| Formulario | `form_id` |
| Paso del formulario | `step_name` |
| Número de paso | `step_number` |
| Tipo de error | `error_type` |

`lead_ref`, `item_name` y `item_category` ya existen. Sin la dimensión, el dato llega igual
pero no se puede ver en los informes; tampoco se ve hacia atrás, solo desde que se crea.

### 3. GA4: el embudo (Explorar → Exploración de embudo)

Pasos:

1. `page_view` con `page_location` que contiene `/ofertas/`.
2. `form_step` con `step_number = 1`.
3. `form_step` con `step_number = 2`.
4. `form_submit` con `form_id` que empieza con `oferta-`.

Desglose por **Formulario** o por **Campaña de la sesión**.

## La agencia (Google Ads)

No tocamos su GTM (GTM-M2J2LBRD) ni su cuenta de Ads. Si quieren usar el envío como
conversión de Ads, hay dos opciones. Ellos eligen:

- importar a Ads el evento clave `generate_lead` de GA4 (filtrado por `lead_source = form`), o
- escuchar en su GTM el evento `form_submit` del dataLayer, con `form_id` que empieza con `oferta-`.

Contar la página `/gracias` también sirve, pero cuenta una recarga como otra consulta.

## Pendiente

- Tablero de Looker: el "Área" no conoce `ofertas`. Sumarlo cuando se rehaga el tablero (PLAN C).
- Política de privacidad: borrador en `/privacidad` (sin indexar); faltan los datos legales de Indiana.
