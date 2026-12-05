"use client";

import { Ic } from "./iconos";
import s from "./Progreso.module.css";
import pasos from "./Pasos.module.css";

/**
 * El encabezado del formulario: los tres pasos numerados, unidos por una
 * línea que se llena. Debajo de cada uno, qué se hace en ese paso; cuando ya
 * está hecho, lo que eligió. Tocando un paso hecho se vuelve a él.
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
                  <Ic nombre="check" strokeWidth="2.4" />
                </button>
              ) : (
                <span
                  className={s.nodo}
                  aria-current={i === paso ? "step" : undefined}
                >
                  {i + 1}
                </span>
              )}
              <span className={s.etiqueta}>{p.etiqueta}</span>
              {/* key: al cambiar de explicación a respuesta, entra de nuevo */}
              <span
                key={respuesta ? "respuesta" : "detalle"}
                className={respuesta ? s.respuesta : s.detalle}
                aria-hidden="true"
              >
                {respuesta || p.detalle}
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

/**
 * Nota del último paso. El enlace abre otra pestaña para no perder lo que ya
 * se completó, y lo avisa a quien usa lector de pantalla.
 */
export function NotaPrivacidad() {
  return (
    <p className={pasos.privacidad}>
      Tus datos solo los usa Indiana para contactarte, por el medio que elijas.{" "}
      <a
        href="/privacidad"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Privacidad (se abre en otra pestaña)"
      >
        Privacidad
      </a>
    </p>
  );
}
