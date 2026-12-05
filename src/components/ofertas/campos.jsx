"use client";

import { Ic, ICONO_OPCION } from "./iconos";
import styles from "./OfertaForm.module.css";

/**
 * Campo con la etiqueta adentro, que sube al escribir; ícono a la izquierda y
 * un ✓ verde cuando el dato quedó bien (lleno, sin error y fuera de foco).
 * El error va debajo, sin ventanas emergentes (como pide el informe).
 */
export function Campo({ id, label, icono, error, opcional = false, children }) {
  return (
    <div className={styles.campo}>
      <div className={`${styles.control} ${icono ? styles.conIcono : ""}`}>
        {icono && (
          <span className={styles.iconoCampo}>
            <Ic nombre={icono} />
          </span>
        )}
        {children}
        <label htmlFor={id} className={styles.label}>
          {label}
          {opcional && <span className={styles.opcional}> (opcional)</span>}
        </label>
        <span className={styles.ok} aria-hidden="true">
          <Ic nombre="check" width="16" height="16" />
        </span>
      </div>
      {error && (
        <span id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

// placeholder " " por defecto: la etiqueta flotante sabe si el campo está
// vacío con :placeholder-shown, y sin placeholder eso no funciona.
export function Texto({ id, register, error, placeholder = " ", ...rest }) {
  return (
    <input
      id={id}
      placeholder={placeholder}
      className={styles.input}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      {...register(id)}
      {...rest}
    />
  );
}

export function Seleccion({ id, register, error, opciones }) {
  return (
    <select
      id={id}
      className={styles.input}
      defaultValue=""
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      {...register(id)}
    >
      <option value="" disabled>
        Elegí una opción
      </option>
      {opciones.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** Opción única con botones e íconos (cómo preferís que te contactemos). */
/** `leyendaOculta`: cuando la pregunta ya está escrita como título del paso. */
export function Botonera({
  name,
  legend,
  opciones,
  register,
  valorActual,
  leyendaOculta = false,
}) {
  return (
    <fieldset className={styles.campo}>
      <legend className={leyendaOculta ? styles.soloLector : styles.leyenda}>
        {legend}
      </legend>
      <div
        className={styles.botonera}
        style={{
          "--elegido": Math.max(
            0,
            opciones.findIndex((o) => o.value === valorActual)
          ),
        }}
      >
        <span className={styles.botoneraFondo} aria-hidden="true" />
        {opciones.map((o) => (
          <label
            key={o.value}
            className={`${styles.botonOpcion} ${valorActual === o.value ? styles.botonOpcionActiva : ""}`}
          >
            <input
              type="radio"
              value={o.value}
              className={styles.radioOculto}
              {...register(name)}
            />
            <Ic nombre={ICONO_OPCION[o.value]} width="17" height="17" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
