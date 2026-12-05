"use client";

import { PASOS } from "./pasos";
import { etiqueta } from "./opciones";
import { Ic } from "./iconos";
import styles from "./Pasos.module.css";

/** Lo que ya eligió, en una línea, para que confirme o cambie antes de enviar. */
function respuestas(variante, valores, opciones) {
  const [primero, segundo] = PASOS[variante];
  const lista = [
    { paso: 0, texto: etiqueta(opciones, valores[primero.campo]) },
  ];

  if (segundo.campo) {
    lista.push({
      paso: 1,
      texto: etiqueta(segundo.opciones, valores[segundo.campo]),
    });
  } else if (valores.entregaUsado) {
    lista.push({
      paso: 1,
      texto: valores.usadoEntrega
        ? `Entrego ${valores.usadoEntrega}`
        : "Entrego mi auto",
    });
  }
  return lista.filter((r) => r.texto);
}

export default function Resumen({ variante, valores, opciones, irA }) {
  return (
    <ul className={styles.resumen} aria-label="Lo que elegiste">
      {respuestas(variante, valores, opciones).map((r) => (
        <li key={r.paso}>
          <button
            type="button"
            onClick={() => irA(r.paso)}
            aria-label={`Cambiar ${r.texto}`}
            className={styles.resumenItem}
          >
            <Ic nombre="check" width="14" height="14" strokeWidth="2.6" />
            {r.texto}
            <span className={styles.resumenCambiar} aria-hidden="true">
              <Ic nombre="lapiz" width="13" height="13" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
