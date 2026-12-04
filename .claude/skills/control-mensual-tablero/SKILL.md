---
name: control-mensual-tablero
description: Control mensual del tablero de Indiana. Carga el tiempo por página y la velocidad en la planilla que lee el tablero, y controla que los contactos estén bien contados. Usar cuando Gonzalo diga "control mensual", "actualizá el tablero", "actualizá el tiempo del tablero", "actualizá la velocidad", o pida revisar que los contactos cuadren. También sirve para los controles sueltos (por ejemplo el del 7 y el 10 de diciembre de 2026).
---

# Control mensual del tablero

Gonzalo dice "control mensual" y espera el recorrido entero, sin más instrucciones:
**leer → cargar → controlar → comprobar → escribir "Lo del mes" → reportar**.
Decidir solo. Preguntar solo lo marcado como "preguntar".

Se hace una vez por mes, la primera semana. El tablero lee casi todo solo de Analytics.
Esto es lo único que no puede leer solo.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Analytics | Propiedad "Indiana", `G-9HJ64VGVLH` (cuenta a71428151, propiedad p536382821). **Nunca "Indiana Web"**, que es de la agencia |
| Planilla | "Indiana - Datos a mano del tablero" (identificador en la memoria `ids-tablero`). Hojas **Tiempo** y **Velocidad** |
| Tablero | Looker, la copia que se entrega (identificador en la memoria `ids-tablero`), hoja "Tiempo por página" y hoja 2 "Lo del mes" |

Todo es de la cuenta **Peugeot Indiana**. Se abre con Claude in Chrome, siempre en `/u/0/`
(en ese Chrome `/u/1/` es la cuenta personal de Gonzalo). La conexión de Google Drive de Claude
**no** ve esta planilla. Cerrar las pestañas al terminar.

## 1. Leer el tiempo por página

- Informe: Analytics → Interacción → **Páginas y pantallas** (`r=all-pages-and-screens`).
- Fechas: del **5 de noviembre de 2026 hasta ayer**. Desde el 5-nov rige la medición nueva.
  Cambiar las fechas con `_u.date00=AAAAMMDD` y `_u.date01=AAAAMMDD` en la dirección.
- Columnas: **Ruta de página** (no "Título"), **Usuarios activos** y **Tiempo medio de interacción por usuario activo**.
- Pasar el tiempo a segundos: 1 min 12 s = 72.

Las 14 páginas, con el nombre que va en la planilla:

| Ruta | Nombre en la planilla |
|---|---|
| `/` | Inicio |
| `/usados` | Usados |
| `/usados/vehiculos` | Listado de usados |
| `/0km` | 0km |
| `/0km/208` | Peugeot 208 0km |
| `/0km/2008` | Peugeot 2008 0km |
| `/0km/408` | Peugeot 408 0km |
| `/0km/3008` | Peugeot 3008 0km |
| `/0km/5008` | Peugeot 5008 0km |
| `/0km/partner` | Partner 0km |
| `/0km/expert` | Expert 0km |
| `/0km/boxer` | Boxer 0km |
| `/planes` | Planes |
| `/postventa` | Postventa |

Las fichas de usados no van: son muchas y cambian todo el tiempo. Ya están en la hoja de Usados.
Si aparece una página nueva con más de 100 personas, **preguntar** si se suma.

## 2. Leer la velocidad

- Fuente: **pagespeed.web.dev**, la parte "Descubre lo que experimentan tus usuarios reales"
  (datos de personas reales, últimos 28 días). La API de PageSpeed suele quedarse sin cupo (error 429).
- Tres filas: todo el sitio en celular, Inicio en celular e Inicio en computadora.
- Datos: **Carga (s)** = LCP; **Respuesta (ms)** = INP.
- Estados: carga "Bien" hasta 2,5 s; respuesta "Bien" hasta 200 ms. Si no, "A mejorar".
- Si una fila dice que no hay datos suficientes, dejar la anterior y avisarlo en el reporte.

## 3. Cargar en la planilla

- Hoja **Tiempo**: columnas Página, Segundos y Personas. Hoja **Velocidad**: Dónde, Carga (s),
  Respuesta (ms), Estado de carga y Estado al tocar.
- Reemplazar los números de cada fila. **No borrar filas ni encabezados.**
- Decimales con coma (1,8). Escribir columna por columna: la tecla Tab no avanza bien en esta planilla.
- Después de cargar, revisar la fila 1: los menús a veces se despliegan solos y se corre todo.

## 4. Controlar los contactos

Cada toque de WhatsApp o teléfono crea un "contacto". Los dos números tienen que dar igual.

- Informe: Analytics → Interacción → **Eventos** (`r=top-events`), mes anterior completo.
- Control: `generate_lead` contra `whatsapp_click` + `phone_click`.
- **Bien:** la diferencia es 0, 1 o 2.
- **Si da más:** buscar el día. Abrir semana por semana, y después día por día.
  Agregar la dimensión **Lead Ref** o **Hora** para ver si es una sola persona.
  - Antecedente: el 21-nov-2026, a las 20 h, una persona tocó WhatsApp 33 veces y quedaron 20 contactos.
    Se aceptó sin cambiar la web.
- **Si es de muchas personas o de varios días: no tocar nada y avisar a Gonzalo.** Puede ser una falla del Tag Manager.

## 5. Comprobar el tablero

- **Primero, mover el período.** En modo edición, el selector de fechas está arriba a la izquierda
  de cada hoja (es uno solo, vale para todo el informe). Configuración → período predeterminado →
  fijo, del primer al último día del mes cerrado. Sin esto, los números no coinciden con "Lo del mes".
- **Comparación con el mes anterior** (desde el informe de diciembre de 2026): en las tarjetas de
  Resumen, activar "Período de comparación" → período anterior. No activarla contra meses antes
  del 5-nov-2026: se medían distinto y las flechas mentirían.
- **Hoja "Semana a semana"** (después de Resumen): los gráficos se acomodan solos al período.
  Reescribir la nota del pie: qué semanas quedan incompletas (primera y última, con sus días)
  y cualquier día sin datos. Sacar la línea del 23-nov cuando ese día ya no esté en el período.
  - Las flechas de arriba de las barras son **tarjetas con fechas fijas propias** (no siguen el período).
    Cada mes, en modo edición, a cada tarjeta: Configuración → período predeterminado personalizado →
    la semana completa que le toca (de lunes a domingo). La comparación queda en "período anterior",
    que es la semana de antes. Hay una tarjeta por semana completa, en los dos gráficos.
  - Arriba de la primera y la última barra va el texto gris "Semana incompleta" si esa semana no
    tiene los 7 días dentro del mes. Si una semana pasa a estar completa, borrar el texto y copiar una tarjeta.
  - Controlar a mano una flecha: (barra nueva − barra anterior) ÷ barra anterior. Tiene que dar lo mismo.
  - El gráfico de personas usa el campo **"Semana ISO del año ISO"** de Analytics, no la fecha con
    granularidad de semana: esa suma las personas de cada día y las infla.
- Abrir la hoja "Tiempo por página" en modo vista y tocar ⋮ → **Actualizar datos**. Esperar unos 15 segundos.
- Los números nuevos tienen que verse en las dos tablas.
- Cambiar las fechas en la nota del pie de "Tiempo por página": "Tiempo: Analytics, del 5 de noviembre al …" y "Velocidad: PageSpeed, 28 días hasta …".

## 6. Escribir "Lo del mes"

Es la hoja 2, después de la carátula: dos tarjetas, "Qué pasó" y "Qué conviene mirar". El cliente la lee primero y llega en el PDF.
Reemplazar el texto de cada tarjeta y el período de la franja de arriba y de la carátula.
En la carátula también va la "Fecha del informe" (el día en que se entrega).
Leer cada número del tablero **después** de mover el período (paso 5), nunca antes.
No prometer cosas que no están decididas (por ejemplo, páginas o formularios que no se aprobaron).
Fechas: el mes que se cerró, desde el 5-nov si es el primero.

Dos partes, frases cortas, sin palabras técnicas:

- **Qué pasó** (6 a 8 líneas): contactos y personas, de dónde vienen, celular o computadora,
  el 0km y el usado más consultados, lo más pedido en Postventa, la velocidad, cualquier caída.
- **Qué conviene mirar** (3 a 5 líneas): lo que tiene muchas visitas y pocos contactos,
  lo que cambió mucho contra el mes anterior, y qué hacer con eso.

Reglas:

- Cada número sale del tablero o de Analytics. Nada estimado sin decirlo.
- Proporciones simples: "9 de cada 10", "un tercio".
- No recomendar sobre algo con menos de 30 personas.
- Nada que critique a la agencia. Lo de los anuncios se dice como dato, no como culpa.

## 7. Reportar

En lenguaje simple, sin bolitas de colores:

- Las 3 páginas con más tiempo y las 3 con menos. Comparar con el mes anterior.
- La velocidad: qué está "Bien" y qué "A mejorar".
- El control de contactos: los dos números y la diferencia.
- Lo que no se pudo hacer, y por qué.

Anotar el resultado en la memoria (`hilo-metricas-diciembre.md` o la que la reemplace).
