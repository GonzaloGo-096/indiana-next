/**
 * Portada de las landings. Diseño integral (5-dic-2026): la foto oficial no
 * va en una tarjeta, se funde con el fondo, que es la misma foto desenfocada.
 * Arriba la firma (Indiana + Peugeot), el texto a la izquierda y los
 * beneficios en una franja al pie. Sin formulario: los botones bajan hasta él.
 *
 * Ocupa el alto exacto de la pantalla. Los movimientos (PortadaEfectos) son
 * todos de CSS: el título entra palabra por palabra, la foto respira y, al
 * bajar, el texto se va y la foto se aleja.
 *
 * Es un componente de servidor: llega armado, sin JavaScript.
 */

/** El título partido en palabras, cada una con su turno para entrar. */
function Titulo({ texto }) {
  return (
    <h1 className={s.titulo}>
      {texto.split(" ").map((palabra, i) => (
        // El espacio va afuera: dentro de un inline-block se pierde.
        <Fragment key={i}>
          <span className={fx.palabra}>
            <span style={{ "--i": i }}>{palabra}</span>
          </span>{" "}
        </Fragment>
      ))}
    </h1>
  );
}

import { Fragment } from "react";
import Image from "next/image";
import CotizarButton from "./CotizarButton";
import Marca from "./Marca";
import { Ic } from "./iconos";
import s from "./Portada.module.css";
import fx from "./PortadaEfectos.module.css";

/** La foto de la portada: la marcada como inicial, o la primera con foto. */
export function fotoInicial(opciones) {
  const conFoto = opciones.filter((o) => o.foto);
  return (conFoto.find((o) => o.foto.inicial) || conFoto[0])?.foto || null;
}

export default function Portada({ v, opciones, fotosStock = [] }) {
  const foto = fotoInicial(opciones) || fotosStock[0] || null;

  return (
    <section className={`${s.portada} ${foto ? "" : s.sinFoto}`} data-sin-barra>
      {foto && (
        <>
          <div className={s.fondo} aria-hidden="true">
            <Image src={foto.url} alt="" fill sizes="20vw" />
          </div>
          <div className={`${s.foto} ${fx.foto}`}>
            <Image
              src={foto.url}
              alt={foto.alt}
              fill
              sizes="(max-width: 991px) 100vw, 65vw"
              preload
              style={{ objectPosition: foto.foco }}
            />
          </div>
        </>
      )}

      <header className={`container ${s.barra}`}>
        <Marca claro />
      </header>

      <div className={`container ${s.cuerpo} ${fx.cuerpo}`}>
        <div className={s.texto}>
          <Titulo texto={v.subtitulo} />
          <p className={`${s.bajada} ${fx.entrar}`}>{v.bajada}</p>
          {/* Una sola acción: bajar al formulario. La persona viene de un
              anuncio y ya sabe qué quiere; no hace falta elegir entre botones. */}
          <CotizarButton
            valores={{}}
            className={`${s.bajar} ${fx.entrar} ${fx.entrarTarde}`}
          >
            <span
              className={`${s.bajarCirculo} ${fx.circulo}`}
              aria-hidden="true"
            >
              <Ic nombre="flechaAbajo" width="26" height="26" strokeWidth="2" />
            </span>
            <span className={s.bajarTexto}>
              {v.titulo}
              <small>3 pasos · menos de un minuto</small>
            </span>
          </CotizarButton>
        </div>
      </div>

      {/* En el celular la franja corre sola (marquesina); la copia
          aria-hidden es la que hace que el giro no tenga corte. */}
      <div className={`container ${s.franja} ${fx.franja}`}>
        <ul className={`${s.beneficios} ${fx.pista}`}>
          {[false, true].flatMap((copia) =>
            v.beneficios.map((b) => (
              <li
                key={`${b}${copia}`}
                className={copia ? fx.copia : undefined}
                aria-hidden={copia || undefined}
              >
                <span className={s.beneficioIcono}>
                  <Ic nombre="check" width="16" height="16" strokeWidth="2.4" />
                </span>
                {b}
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}
