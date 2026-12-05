"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import FotoCambiante from "./FotoCambiante";
import OfertaForm from "./OfertaForm";
import s from "./Escenario.module.css";
import t from "./Telon.module.css";

/**
 * La escena de la landing: la portada (children) y el formulario son una
 * sola escena continua, con la foto del auto fija detrás como un telón.
 * Al bajar, el auto avanza, se agranda y se desenfoca hasta volverse el
 * fondo de color del formulario (Telon.module.css). Al elegir un modelo, el
 * telón cambia a ese auto.
 *
 * Donde el navegador no sabe atar animaciones al desplazamiento (Firefox), o
 * con movimiento reducido, el cambio pasa igual, con una transición, cuando
 * el formulario entra en pantalla (data-fase).
 */
const ISOTIPO = "/assets/logos/logos-indiana/indiana-isotipo.webp";

export default function Escenario({ v, opciones, fotosStock = [], children }) {
  const [eleccion, setEleccion] = useState("");
  const alElegir = useCallback((valor) => setEleccion(valor || ""), []);
  const seccion = useRef(null);
  const [enFormulario, setEnFormulario] = useState(false);

  // El sitio pone overflow-x: hidden y overflow-y: auto en html y body
  // (globals.css). Eso hace de body un contenedor que "se desplaza" sin
  // desplazarse nunca, y ahí no funcionan ni el telón fijo (sticky) ni la
  // línea de tiempo atada al desplazamiento. En la landing body queda con
  // overflow-x: clip (recorta igual) y overflow-y: visible; se devuelve como
  // estaba al salir. Recién entonces se activa la escena (data-viva): antes,
  // la portada se ve quieta, como sin JavaScript.
  useEffect(() => {
    const { body, documentElement: html } = document;
    const antes = [
      html.style.overflowX,
      body.style.overflowX,
      body.style.overflowY,
    ];
    html.style.overflowX = "clip";
    body.style.overflowX = "clip";
    body.style.overflowY = "visible";
    html.setAttribute("data-viva", "");
    return () => {
      html.removeAttribute("data-viva");
      [html.style.overflowX, body.style.overflowX, body.style.overflowY] =
        antes;
    };
  }, []);

  useEffect(() => {
    const atadoAlScroll =
      CSS.supports("animation-timeline: view()") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (atadoAlScroll || !seccion.current) return;
    const observador = new IntersectionObserver(
      ([e]) => setEnFormulario(e.intersectionRatio >= 0.5),
      { threshold: [0, 0.5, 1] }
    );
    observador.observe(seccion.current);
    return () => observador.disconnect();
  }, []);

  const conFoto = opciones.filter((o) => o.foto);
  const enEscena =
    conFoto.find((o) => o.value === eleccion) ||
    conFoto.find((o) => o.foto.inicial) ||
    conFoto[0];
  const foto = enEscena?.foto || fotosStock[0] || null;

  return (
    <div
      className={t.escena}
      data-fase={enFormulario ? "formulario" : undefined}
    >
      <div className={t.telon} aria-hidden="true">
        {foto && (
          <div className={t.desenfocada}>
            <FotoCambiante foto={foto} sizes="20vw" desenfocada />
          </div>
        )}
        <div className={t.veloPortada} />
        <div className={t.veloFormulario} />
        {foto && (
          <div className={t.nitida}>
            <div className={t.nitidaInterior}>
              <FotoCambiante
                foto={foto}
                sizes="(max-width: 991px) 100vw, 65vw"
                preload
              />
            </div>
          </div>
        )}
      </div>

      {children}

      <section
        ref={seccion}
        className={s.seccion}
        aria-label={v.titulo}
        data-sin-barra
      >
        {/* El símbolo de Indiana firma el formulario, arriba a la izquierda */}
        <div className={s.isotipo} aria-hidden="true">
          <div className="container">
            <Image src={ISOTIPO} alt="" width={438} height={487} />
          </div>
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
    </div>
  );
}
