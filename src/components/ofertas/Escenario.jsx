"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import OfertaForm from "./OfertaForm";
import styles from "./Escenario.module.css";

/**
 * Portada "showroom": el auto que la persona elige en el formulario aparece
 * grande en el escenario y cambia en vivo (idea tomada de Porsche y Cupra,
 * investigación del 4-dic-2026). En usados no hay un auto que mostrar: el
 * escenario muestra las garantías.
 */
function AutoEnEscena({ opcion, destacada }) {
  if (!opcion?.imagen) return null;
  return (
    <figure className={styles.auto} key={opcion.value}>
      <div className={styles.autoFoto}>
        <Image
          src={opcion.imagen.url}
          alt={opcion.imagen.alt || opcion.label}
          fill
          sizes="(max-width: 767px) 92vw, 640px"
          priority={destacada}
        />
      </div>
      <figcaption className={styles.autoTexto}>
        <span className={styles.autoNombre}>{opcion.label}</span>
        <span className={styles.autoUso}>{opcion.uso}</span>
        {/* En planes, la cuota es el dato principal (como Peugeot Francia). */}
        {opcion.precio && (
          <span className={styles.autoPrecio}>
            <small>Cuota desde</small> {opcion.precio}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

export default function Escenario({ v, opciones }) {
  const [eleccion, setEleccion] = useState("");
  const alElegir = useCallback((valor) => setEleccion(valor || ""), []);

  const conFotos = opciones.filter((o) => o.imagen);
  const elegida = conFotos.find((o) => o.value === eleccion);
  const enEscena = elegida || conFotos[0];

  return (
    <section className={styles.escenario}>
      <div className={`container ${styles.interior}`}>
        <div className={styles.columna}>
          <p className={styles.sobretitulo}>Concesionario oficial Peugeot · Tucumán</p>
          <h1 className={styles.titulo}>{v.subtitulo}</h1>
          {enEscena ? (
            <AutoEnEscena opcion={enEscena} destacada={!elegida} />
          ) : (
            <ul className={styles.garantias}>
              {v.beneficios.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {enEscena && (
            <ul className={styles.beneficios}>
              {v.beneficios.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>
        <OfertaForm
          variante={v.slug}
          titulo={v.titulo}
          boton={v.boton}
          opciones={opciones}
          onEleccion={alElegir}
        />
      </div>
    </section>
  );
}
