"use client";

import { Ic } from "./iconos";
import s from "./Progreso.module.css";

/**
 * Lo primero del formulario: los pasos grandes, unidos por una línea que se
 * llena. Debajo de cada paso hecho va lo que eligió; tocándolo se vuelve a
 * ese paso para cambiarlo.
 */
export default function Progreso({ pasos, paso, irA, respuestas = [] }) {
  return (
    <div className={s.progreso}>
      <ol
        className={s.pasos}
        style={{ "--avance": paso / (pasos.length - 1) }}
        aria-label={`Paso ${paso + 1} de ${pasos.length}`}
      >
        {pasos.map((p, i) => {
          const hecho = i < paso;
          const respuesta = hecho ? respuestas[i] : "";
          const clase = hecho ? s.hecho : i === paso ? s.actual : "";
          return (
            <li key={p.id} className={clase}>
              {hecho ? (
                <button
                  type="button"
                  className={s.nodo}
                  onClick={() => irA(i)}
                  aria-label={
                    respuesta
                      ? `Cambiar ${p.etiqueta}: ${respuesta}`
                      : `Volver a ${p.etiqueta}`
                  }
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
              <span className={s.respuesta} aria-hidden="true">
                {respuesta || " "}
              </span>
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
