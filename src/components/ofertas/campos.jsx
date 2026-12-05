"use client";

import styles from "./OfertaForm.module.css";

/** Etiqueta, campo y error debajo (sin ventanas emergentes, como pide el informe). */
export function Campo({ id, label, error, opcional = false, children }) {
  return (
    <div className={styles.campo}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {opcional && <span className={styles.opcional}> (opcional)</span>}
      </label>
      {children}
      {error && (
        <span id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export function Texto({ id, register, error, ...rest }) {
  return (
    <input
      id={id}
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

/** Opción única con botones (cómo preferís que te contactemos). */
export function Botonera({ name, legend, opciones, register, valorActual }) {
  return (
    <fieldset className={styles.campo}>
      <legend className={styles.label}>{legend}</legend>
      <div className={styles.botonera}>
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
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
