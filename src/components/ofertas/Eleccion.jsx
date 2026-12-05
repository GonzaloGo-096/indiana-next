"use client";

import Image from "next/image";
import { Ic, ICONO_OPCION } from "./iconos";
import styles from "./Eleccion.module.css";

/**
 * Tocar una opción con el mouse o el dedo pasa solo al paso siguiente; con
 * teclado no (las flechas también "clickean" un radio, y saltar de paso al
 * moverse entre opciones sería una trampa). `detail` es 0 en esos clicks.
 */
function alTocar(e, avanzar) {
  if (e.detail > 0) avanzar();
}

/**
 * Lo de adentro de una opción de texto: ícono, texto (y aclaración) y la
 * marca que se llena al elegirla. Lo usan Opciones y el Sí/No de usados.
 */
export function ContenidoOpcion({ valor, label, uso, icono }) {
  const nombre = icono || ICONO_OPCION[valor];
  return (
    <>
      {nombre && (
        <span className={styles.opcionIcono}>
          <Ic nombre={nombre} />
        </span>
      )}
      <span className={styles.opcionTexto}>
        {label}
        {uso && <small>{uso}</small>}
      </span>
      <span className={styles.opcionMarca} aria-hidden="true">
        <Ic nombre="check" width="14" height="14" strokeWidth="2.6" />
      </span>
    </>
  );
}

/** Opciones grandes con foto (modelos, planes); sin fotos, como lista (tipos de usado). */
export function Mosaico({
  campo,
  opciones,
  register,
  valorActual,
  avanzar,
  error,
}) {
  const conFoto = opciones.some((o) => o.imagen);
  if (!conFoto) {
    return (
      <Opciones
        campo={campo}
        opciones={opciones}
        register={register}
        valorActual={valorActual}
        avanzar={avanzar}
      />
    );
  }
  const conPrecio = opciones.some((o) => o.precio);
  const clase = `${styles.mosaico} ${conPrecio ? styles.mosaicoAncho : ""}`;

  return (
    <div className={clase} role="radiogroup" aria-invalid={Boolean(error)}>
      {opciones.map((o) => (
        <label
          key={o.value}
          className={`${styles.ficha} ${valorActual === o.value ? styles.fichaActiva : ""}`}
        >
          <input
            type="radio"
            value={o.value}
            className={styles.radioOculto}
            {...register(campo)}
            onClick={(e) => alTocar(e, avanzar)}
          />
          <span className={styles.fichaFoto}>
            {o.imagen ? (
              <Image src={o.imagen.url} alt="" fill sizes="160px" />
            ) : (
              <span className={styles.fichaSinFoto}>
                <Ic nombre="pregunta" width="28" height="28" />
              </span>
            )}
          </span>
          <span className={styles.fichaTexto}>
            <span className={styles.fichaNombre}>{o.label}</span>
            {o.uso && <span className={styles.fichaUso}>{o.uso}</span>}
            {o.precio && (
              <span className={styles.fichaPrecio}>
                <small>desde</small> {o.precio}
              </span>
            )}
          </span>
        </label>
      ))}
    </div>
  );
}

/** Una sola elección entre pocas opciones de texto (forma de pago, cuota). */
export function Opciones({ campo, opciones, register, valorActual, avanzar }) {
  return (
    <div className={styles.opciones} role="radiogroup">
      {opciones.map((o) => (
        <label
          key={o.value}
          className={`${styles.opcion} ${valorActual === o.value ? styles.opcionActiva : ""}`}
        >
          <input
            type="radio"
            value={o.value}
            className={styles.radioOculto}
            {...register(campo)}
            onClick={(e) => alTocar(e, avanzar)}
          />
          <ContenidoOpcion valor={o.value} label={o.label} uso={o.uso} />
        </label>
      ))}
    </div>
  );
}
