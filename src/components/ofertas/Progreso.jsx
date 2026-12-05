"use client";

import { Ic } from "./iconos";
import s from "./Progreso.module.css";

// Lo que se le dice en cada paso: cuánto falta, en positivo.
function aliento(paso, total) {
  if (paso === 0) return { icono: "reloj", texto: "Menos de 1 minuto" };
  if (paso === total - 1) return { icono: "check", texto: "Último paso" };
  return { icono: "check", texto: "¡Vas muy bien!" };
}

/**
 * Encabezado del formulario: los pasos como íconos unidos por una línea que
 * se llena. Los pasos hechos se pueden tocar para volver a ellos.
 */
export default function Progreso({ titulo, pasos, paso, irA }) {
  const { icono, texto } = aliento(paso, pasos.length);
  return (
    <div className={s.progreso}>
      <p className={s.cabecera}>
        <span className={s.titulo}>{titulo}</span>
        <span className={s.aliento} key={paso}>
          <Ic nombre={icono} width="14" height="14" />
          {texto}
        </span>
      </p>
      <ol
        className={s.pasos}
        style={{ "--avance": paso / (pasos.length - 1) }}
        aria-label={`Paso ${paso + 1} de ${pasos.length}`}
      >
        {pasos.map((p, i) => {
          const hecho = i < paso;
          const clase = hecho ? s.hecho : i === paso ? s.actual : "";
          return (
            <li key={p.id} className={clase}>
              {hecho ? (
                <button
                  type="button"
                  className={s.nodo}
                  onClick={() => irA(i)}
                  aria-label={`Volver a ${p.etiqueta}`}
                >
                  <Ic nombre="check" />
                </button>
              ) : (
                <span
                  className={s.nodo}
                  aria-current={i === paso ? "step" : undefined}
                >
                  <Ic nombre={p.icono} />
                </span>
              )}
              <span className={s.etiqueta}>{p.etiqueta}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const GARANTIAS = [
  { icono: "escudo", texto: "Datos seguros" },
  { icono: "check", texto: "Sin compromiso" },
  { icono: "usuario", texto: "Atención personal" },
];

/** Fila fija al pie del formulario: lo que tranquiliza antes de dejar datos. */
export function Garantias() {
  return (
    <ul className={s.garantias}>
      {GARANTIAS.map((g) => (
        <li key={g.texto}>
          <Ic nombre={g.icono} width="15" height="15" />
          {g.texto}
        </li>
      ))}
    </ul>
  );
}
