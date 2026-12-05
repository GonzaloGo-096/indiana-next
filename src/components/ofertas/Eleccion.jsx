"use client";

import { Ic, ICONO_OPCION } from "./iconos";
import styles from "./Eleccion.module.css";

/**
 * Tocar una opción con el mouse o el dedo pasa solo al paso siguiente; con
 * teclado no (las flechas también "clickean" un radio, y saltar de paso al
 * moverse entre opciones sería una trampa). `detail` es 0 en esos clicks.
 */
export function alTocar(e, avanzar) {
  // El valor tocado viaja: usados no avanza si eligió "Entrego mi usado"
  if (e.detail > 0) avanzar(e.currentTarget.value);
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

/** Una sola elección entre pocas opciones de texto (forma de pago, cuota). */
export function Opciones({
  campo,
  opciones,
  register,
  valorActual,
  avanzar,
  className = "",
}) {
  return (
    <div className={`${styles.opciones} ${className}`} role="radiogroup">
      {opciones.map((o, i) => (
        <label
          key={o.value}
          className={`${styles.opcion} ${valorActual === o.value ? styles.opcionActiva : ""}`}
          style={{ "--i": i }}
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
