"use client";

import { useCallback, useState } from "react";
import FotoCambiante from "./FotoCambiante";
import OfertaForm from "./OfertaForm";
import s from "./Escenario.module.css";

/**
 * Sección del formulario: ocupa exactamente el alto de la pantalla, así se ve
 * entera sin desplazarse. El fondo es la foto del modelo elegido, muy
 * desenfocada: el color de la sección cambia con la elección.
 * data-sin-barra: mientras se ve, la barra del celular se esconde (BarraCelular).
 */
export default function Escenario({ v, opciones, fotosStock = [] }) {
  const [eleccion, setEleccion] = useState("");
  const alElegir = useCallback((valor) => setEleccion(valor || ""), []);

  const conFoto = opciones.filter((o) => o.foto);
  const enEscena =
    conFoto.find((o) => o.value === eleccion) ||
    conFoto.find((o) => o.foto.inicial) ||
    conFoto[0];
  const fondo = enEscena?.foto || fotosStock[0] || null;

  return (
    <section className={s.seccion} aria-label={v.titulo} data-sin-barra>
      <div className={s.ambiente} aria-hidden="true">
        {fondo && <FotoCambiante foto={fondo} sizes="20vw" desenfocada />}
      </div>

      <div className={`container ${s.centro}`}>
        <OfertaForm
          variante={v.slug}
          titulo={v.titulo}
          boton={v.boton}
          opciones={opciones}
          onEleccion={alElegir}
        />
      </div>
    </section>
  );
}
