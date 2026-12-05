"use client";

import { useState } from "react";
import Image from "next/image";
import s from "./FotoCambiante.module.css";

/**
 * Foto que cambia con un fundido: la anterior queda debajo mientras la nueva
 * aparece, así nunca se ve un hueco mientras carga. `desenfocada` la usa como
 * fondo de color (el "ambiente" de la sección del formulario).
 */
export default function FotoCambiante({
  foto,
  sizes,
  desenfocada = false,
  preload = false,
}) {
  const [mostrada, setMostrada] = useState(foto);
  const [previa, setPrevia] = useState(null);
  if (foto?.url !== mostrada?.url) {
    setPrevia(mostrada);
    setMostrada(foto);
  }
  const clase = `${s.foto} ${desenfocada ? s.desenfocada : ""}`;

  return (
    <div className={s.capa} aria-hidden={desenfocada || undefined}>
      {previa && (
        <Image
          src={previa.url}
          alt=""
          fill
          sizes={sizes}
          className={clase}
          style={{ objectPosition: previa.foco }}
        />
      )}
      {mostrada && (
        <Image
          key={mostrada.url}
          src={mostrada.url}
          alt={desenfocada ? "" : mostrada.alt}
          fill
          sizes={sizes}
          className={`${clase} ${previa ? s.entra : ""}`}
          preload={preload && !previa}
          style={{ objectPosition: mostrada.foco }}
        />
      )}
    </div>
  );
}
