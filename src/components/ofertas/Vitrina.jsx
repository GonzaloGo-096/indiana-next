"use client";

import Image from "next/image";
import { useWatch } from "react-hook-form";
import { Ic, ICONO_OPCION } from "./iconos";
import { AUTO_ELEGIDO } from "./transicion";
import s from "./Vitrina.module.css";

/** "Peugeot 2008" → "2008": el nombre gigante de fondo va sin la marca. */
function nombreCorto(label = "") {
  return label.replace(/^Peugeot\s+/i, "");
}

/**
 * Pasos 2 y 3: lo que eligió en el paso 1, en grande, como en una vitrina.
 * El auto llega volando desde su tarjeta (transicion.js) y queda acá mientras
 * completa el resto. `children`: lo que se suma encima (la vista previa).
 */
export default function Vitrina({ opcion, alCambiar, children }) {
  if (!opcion) return null;
  return (
    <div className={s.vitrina}>
      <span className={s.gigante} aria-hidden="true">
        {nombreCorto(opcion.label)}
      </span>
      <span className={s.piso} aria-hidden="true" />
      <div className={s.foto} style={{ viewTransitionName: AUTO_ELEGIDO }}>
        {opcion.imagen ? (
          <Image
            src={opcion.imagen.url}
            alt={opcion.label}
            fill
            sizes="(max-width: 991px) 30vw, 40vw"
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
        <span className={s.etiqueta}>Tu elección</span>
        <strong className={s.nombre}>{opcion.label}</strong>
        <span className={s.detalle}>
          {opcion.precio ? `Cuota desde ${opcion.precio}` : opcion.uso}
        </span>
        <button type="button" className={s.cambiar} onClick={alCambiar}>
          <Ic nombre="lapiz" width="15" height="15" />
          Cambiar
        </button>
      </div>

      {children}
    </div>
  );
}

const PREVIA = {
  whatsapp: { titulo: "WhatsApp", icono: "whatsapp" },
  llamada: { titulo: "Llamada", icono: "telefono" },
  mail: { titulo: "Mail", icono: "mail" },
};

function mensaje(medio, { nombre, celular, email }, tema) {
  const hola = `¡Hola${nombre ? ` ${nombre}` : ""}!`;
  if (medio === "llamada") {
    return `${hola} Te llamamos al ${celular || "celular que nos dejes"}, en horario comercial.`;
  }
  if (medio === "mail") {
    return `${hola} Te escribimos a ${email || "tu mail"} con toda la información.`;
  }
  return `${hola} Soy tu asesor de Indiana. Ya tengo tu consulta${tema ? ` sobre ${tema}` : ""}.`;
}

/**
 * Paso 3: cómo le va a llegar el contacto, armado con lo que va escribiendo.
 * Es solo una muestra (aria-hidden): los datos de verdad están en los campos.
 */
export function VistaPrevia({ control, opcion }) {
  const [medio, nombre, celular, email] = useWatch({
    control,
    name: ["medio", "nombre", "celular", "email"],
  });
  const previa = PREVIA[medio] || PREVIA.whatsapp;
  const tema = opcion?.value === "no-se" ? "" : opcion?.label;
  const primerNombre = (nombre || "").trim().split(/\s+/)[0];

  return (
    <div className={s.previa} aria-hidden="true">
      <span className={s.previaCabecera}>
        <span className={s.previaIcono} data-medio={medio}>
          <Ic nombre={previa.icono} width="16" height="16" />
        </span>
        Así te contactamos · {previa.titulo}
      </span>
      <p className={s.globo} key={medio}>
        {mensaje(medio, { nombre: primerNombre, celular, email }, tema)}
      </p>
    </div>
  );
}
