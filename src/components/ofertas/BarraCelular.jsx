"use client";

import { elegirEnFormulario } from "./elegir";
import styles from "./BarraCelular.module.css";

/**
 * Barra fija abajo, solo en celular. "Que me llamen" abre el formulario con
 * "Llamada" ya elegida (decisión del 4-dic-2026: el informe no decía qué hacía).
 * El botón de contacto lleva al formulario y no a WhatsApp: la landing existe
 * para que el contacto quede registrado en Tecnom con su campaña.
 */
export default function BarraCelular() {
  return (
    <div className={styles.barraCelular}>
      <button
        type="button"
        className={styles.barraPrincipal}
        onClick={() => elegirEnFormulario()}
      >
        Hablar con un asesor
      </button>
      <button
        type="button"
        className={styles.barraSecundaria}
        onClick={() => elegirEnFormulario({ medio: "llamada" })}
      >
        Que me llamen
      </button>
    </div>
  );
}
