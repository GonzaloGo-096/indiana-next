import s from "./Acciones.module.css";

/** Flecha larga, la misma línea que la de la portada. */
function Flecha({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 12"
      width="32"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 6h29M25 1l5 5-5 5" />
    </svg>
  );
}

/**
 * Los botones del pie del formulario. El principal dice adónde lleva
 * ("Siguiente · Pago"): la persona sabe qué viene antes de tocarlo.
 *
 * `listo`: el paso ya tiene respuesta. Hasta entonces el botón se ve en
 * espera (más claro), sin desactivarse: si lo toca, aparece el aviso de qué
 * falta. Al elegir, se enciende con un brillo que lo cruza una vez.
 */
export default function Acciones({
  paso,
  ultimo,
  listo,
  enviando,
  boton,
  destino,
  alVolver,
  alAvanzar,
}) {
  const clase = `${s.siguiente} ${listo ? s.listo : ""}`;

  return (
    <div className={s.acciones}>
      {paso > 0 && (
        <button type="button" className={s.volver} onClick={alVolver}>
          <Flecha className={s.flechaVolver} />
          Volver
        </button>
      )}
      {ultimo ? (
        <button type="submit" className={clase} disabled={enviando}>
          {enviando && <span className={s.ruedita} aria-hidden="true" />}
          <span className={s.texto}>{enviando ? "Enviando..." : boton}</span>
          {!enviando && <Flecha className={s.flecha} />}
        </button>
      ) : (
        <button type="button" className={clase} onClick={alAvanzar}>
          <span className={s.texto}>
            Siguiente
            {destino && <span className={s.destino}>{destino}</span>}
          </span>
          <Flecha className={s.flecha} />
        </button>
      )}
    </div>
  );
}
