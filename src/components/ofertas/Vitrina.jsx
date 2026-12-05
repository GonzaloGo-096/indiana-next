"use client";

import Image, { getImageProps } from "next/image";
import { Ic, ICONO_OPCION } from "./iconos";
import { AUTO_ELEGIDO } from "./transicion";
import Silueta from "./Silueta";
import s from "./Vitrina.module.css";

const TAMANO_VITRINA = "(max-width: 991px) 30vw, 40vw";

// Lo más que se espera a la foto antes del viaje: si la red es lenta, el auto
// viaja igual y la foto aparece apenas llega.
const ESPERA_MAXIMA_MS = 600;

/**
 * Empieza a bajar la foto de la vitrina apenas se elige el auto. La vitrina
 * la pide más grande que la tarjeta; sin esto, el auto llegaba volando a un
 * lugar todavía vacío y desaparecía un instante. Mismo srcset y sizes que el
 * <Image> de abajo, así el navegador elige el mismo archivo y lo toma de la
 * caché. Devuelve una promesa que se cumple cuando está lista (o al tope).
 */
export function precargarVitrina(opcion) {
  if (!opcion?.imagen) return Promise.resolve();
  const { props } = getImageProps({
    src: opcion.imagen.url,
    alt: "",
    fill: true,
    sizes: TAMANO_VITRINA,
  });
  const img = new window.Image();
  img.sizes = props.sizes;
  img.srcset = props.srcSet;
  img.src = props.src;
  const tope = new Promise((listo) => setTimeout(listo, ESPERA_MAXIMA_MS));
  // Si la foto falla, la vitrina muestra lo que pueda: no hay nada que avisar
  // acá, el <Image> de la vitrina la vuelve a pedir y ahí se ve el error.
  const cargada = img.decode().catch(() => {});
  return Promise.race([cargada, tope]);
}

/** "Peugeot 2008" → ["Peugeot", "2008"]: la marca chica, el modelo grande. */
function partesDelNombre(label = "") {
  const [, marca, modelo] = /^(Peugeot)\s+(.+)$/i.exec(label) || [];
  return marca ? [marca, modelo] : ["", label];
}

/**
 * Pasos 2 y 3: lo que eligió en el paso 1, en grande, como en una vitrina.
 * El auto llega volando desde su tarjeta (transicion.js) y queda acá mientras
 * completa el resto. Abajo, la ficha: el nombre del modelo es la pieza
 * tipográfica (antes era un número gigante detrás del auto, que competía
 * con él). Debajo, lo que respondió en los pasos intermedios ("Contado"),
 * cada uno con su "Cambiar": no solo el modelo se puede corregir.
 */
export default function Vitrina({ opcion, pasos, paso, respuestas, irA }) {
  if (!opcion) return null;
  // respuestas[0]: el nombre elegido (en usados, el auto puntual del stock)
  const [peugeot, modelo] = partesDelNombre(respuestas[0] || opcion.label);
  const marca = peugeot || opcion.antetitulo;
  // Todos los pasos intermedios, respondidos o no: el lugar queda reservado
  // desde el paso 2, así al llegar al 3 la vitrina no se mueve; solo aparece
  // el dato.
  const datos = pasos
    .map((p, i) => ({ i, etiqueta: p.etiqueta, valor: respuestas[i] }))
    .filter((d) => d.i > 0 && d.i < pasos.length - 1);

  return (
    <div className={`${s.vitrina} ${opcion.silueta ? s.conSilueta : ""}`}>
      <span className={s.piso} aria-hidden="true" />
      <div className={s.foto} style={{ viewTransitionName: AUTO_ELEGIDO }}>
        {opcion.silueta ? (
          <Silueta tipo={opcion.silueta} />
        ) : opcion.imagen ? (
          <Image
            src={opcion.imagen.url}
            alt={opcion.label}
            fill
            sizes={TAMANO_VITRINA}
          />
        ) : (
          <span className={s.icono}>
            <Ic
              nombre={ICONO_OPCION[opcion.value] || "pregunta"}
              width="140"
              height="140"
              strokeWidth="1"
            />
          </span>
        )}
      </div>

      <div className={s.ficha}>
        <strong className={s.nombre}>
          {marca && (
            <span className={`${s.marca} ${peugeot ? "" : s.antetitulo}`}>
              {marca}
            </span>
          )}
          {modelo}
        </strong>
        {opcion.precio && (
          <span className={s.detalle}>Cuota desde {opcion.precio}</span>
        )}
        <button type="button" className={s.cambiar} onClick={() => irA(0)}>
          <Ic nombre="lapiz" width="15" height="15" />
          Cambiar
        </button>
        {datos.length > 0 && (
          <ul className={s.datos}>
            {datos.map((d) => (
              <li
                key={d.i}
                className={d.i < paso && d.valor ? "" : s.pendiente}
                aria-hidden={d.i < paso && d.valor ? undefined : true}
                inert={d.i < paso && d.valor ? undefined : true}
              >
                <span className={s.datoEtiqueta}>{d.etiqueta}</span>
                <strong className={s.datoValor}>{d.valor || "—"}</strong>
                <button
                  type="button"
                  className={s.cambiar}
                  onClick={() => irA(d.i)}
                  aria-label={`Cambiar ${d.etiqueta}: ${d.valor}`}
                >
                  <Ic nombre="lapiz" width="15" height="15" />
                  Cambiar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
