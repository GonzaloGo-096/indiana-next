"use client";

import { useCallback, useState } from "react";
import FotoCambiante from "./FotoCambiante";
import OfertaForm from "./OfertaForm";
import s from "./Escenario.module.css";

/**
 * Sección del formulario: a la izquierda la foto del modelo que la persona va
 * eligiendo (cambia con un fundido) y a la derecha el formulario. El fondo es
 * la misma foto desenfocada, así el color de la sección acompaña la elección.
 *
 * Usados no tiene un auto que elegir: va solo el formulario, centrado.
 */
export default function Escenario({ v, opciones, fotosStock = [] }) {
  const [eleccion, setEleccion] = useState("");
  const alElegir = useCallback((valor) => setEleccion(valor || ""), []);

  const conFoto = opciones.filter((o) => o.foto);
  const elegida = conFoto.find((o) => o.value === eleccion);
  const enEscena = elegida || conFoto.find((o) => o.foto.inicial) || conFoto[0];
  const fondo = enEscena?.foto || fotosStock[0] || null;

  return (
    <section className={s.seccion} aria-label={v.titulo}>
      <div className={s.ambiente} aria-hidden="true">
        {fondo && <FotoCambiante foto={fondo} sizes="30vw" desenfocada />}
      </div>

      <div
        className={`container ${s.grilla} ${enEscena ? "" : s.soloFormulario}`}
      >
        {enEscena && (
          <aside className={s.lado} aria-hidden="true">
            <div className={s.marco}>
              <FotoCambiante
                foto={enEscena.foto}
                sizes="(max-width: 991px) 1px, 45vw"
              />
            </div>
            <div className={s.leyenda} key={enEscena.value}>
              <span className={s.leyendaEtiqueta}>
                {elegida ? "Tu elección" : "Elegí el tuyo"}
              </span>
              <strong>{enEscena.label}</strong>
              <span>
                {enEscena.precio
                  ? `Cuota desde ${enEscena.precio}`
                  : enEscena.uso}
              </span>
            </div>
          </aside>
        )}

        <div className={s.panel}>
          <OfertaForm
            variante={v.slug}
            titulo={v.titulo}
            boton={v.boton}
            opciones={opciones}
            onEleccion={alElegir}
          />
        </div>
      </div>
    </section>
  );
}
