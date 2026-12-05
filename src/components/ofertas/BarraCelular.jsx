"use client";

import { useEffect, useState } from "react";
import { elegirEnFormulario } from "./elegir";
import styles from "./BarraCelular.module.css";

/**
 * Barra fija abajo, solo en celular. "Que me llamen" abre el formulario con
 * "Llamada" ya elegida (decisión del 4-dic-2026: el informe no decía qué hacía).
 * El botón de contacto lleva al formulario y no a WhatsApp: la landing existe
 * para que el contacto quede registrado en Tecnom con su campaña.
 *
 * Se esconde mientras se ve la portada o el formulario (las secciones con
 * data-sin-barra): ahí los mismos botones ya están a la vista, y la barra
 * tapaba el final de la sección.
 */
export default function BarraCelular() {
  const [oculta, setOculta] = useState(true);

  useEffect(() => {
    const zonas = document.querySelectorAll("[data-sin-barra]");
    const visibles = new Set();
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.intersectionRatio >= 0.3) visibles.add(e.target);
          else visibles.delete(e.target);
        }
        setOculta(visibles.size > 0);
      },
      { threshold: [0, 0.3] }
    );
    zonas.forEach((z) => observador.observe(z));
    return () => observador.disconnect();
  }, []);

  return (
    <div
      className={`${styles.barraCelular} ${oculta ? styles.oculta : ""}`}
      inert={oculta}
    >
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
