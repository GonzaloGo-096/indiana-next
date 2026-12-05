"use client";

import { elegirEnFormulario } from "./elegir";

/** Botón de una tarjeta: completa el formulario con esa opción y baja hasta él. */
export default function CotizarButton({
  valores,
  className,
  children = "Cotizar",
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => elegirEnFormulario(valores)}
    >
      {children}
    </button>
  );
}
