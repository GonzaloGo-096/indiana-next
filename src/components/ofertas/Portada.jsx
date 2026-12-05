import { Fragment } from "react";
import CotizarButton from "./CotizarButton";
import Marca from "./Marca";
import Destacado from "./Destacado";
import Desfile from "./Desfile";
import { Ic } from "./iconos";
import s from "./Portada.module.css";
import fx from "./PortadaEfectos.module.css";

/**
 * Portada de las landings: la firma (Indiana + Peugeot), el título, la
 * bajada y una flecha que baja al formulario; los beneficios al pie.
 *
 * No tiene foto propia: el auto es el telón de la escena (Escenario.jsx),
 * fijo detrás de la portada y del formulario, y la portada es transparente.
 * Los movimientos de entrada están en PortadaEfectos.module.css.
 *
 * Es un componente de servidor: llega armado, sin JavaScript.
 */

/** Palabras que entran de a una; `desde` sigue la cuenta del turno. */
function Palabras({ texto, desde = 0 }) {
  return texto.split(" ").map((palabra, i) => (
    // El espacio va afuera: dentro de un inline-block se pierde.
    <Fragment key={i}>
      <span className={fx.palabra}>
        <span style={{ "--i": desde + i }}>{palabra}</span>
      </span>{" "}
    </Fragment>
  ));
}

/**
 * El título en dos tamaños: lo que se le pide, grande ("Contanos qué modelo
 * buscás"), y la promesa, más chica abajo ("y te asesoramos
 * personalmente"). Todo grande se leía como un bloque.
 */
function Titulo({ texto, complemento }) {
  const cantidad = texto.split(" ").length;
  return (
    <h1 className={s.titulo}>
      <Palabras texto={texto} />
      {complemento && (
        <span className={s.complemento}>
          <Palabras texto={complemento} desde={cantidad} />
        </span>
      )}
    </h1>
  );
}

/** La foto de la portada: la marcada como inicial, o la primera con foto. */
export function fotoInicial(opciones) {
  const conFoto = opciones.filter((o) => o.foto);
  return (conFoto.find((o) => o.foto.inicial) || conFoto[0])?.foto || null;
}

export default function Portada({ v, opciones, fotosStock = [] }) {
  const conFoto = Boolean(fotoInicial(opciones) || fotosStock[0]);
  // Sin foto (usados): pasan los dibujos de los tipos de auto (Desfile.jsx)
  const conDesfile = !conFoto && v.slug === "usados";

  return (
    <section
      className={`${s.portada} ${conFoto ? "" : s.sinFoto} ${conDesfile ? s.conDesfile : ""}`}
      data-sin-barra
    >
      {/* Celular: el lugar donde se ve el auto del telón */}
      {conFoto && <div className={s.hueco} aria-hidden="true" />}
      {conDesfile && <Desfile />}

      <header className={`container ${s.barra} ${fx.irsePrimero}`}>
        <Marca claro />
      </header>

      <div className={`container ${s.cuerpo} ${fx.cuerpo}`}>
        <div className={s.texto}>
          <Titulo texto={v.subtitulo} complemento={v.complemento} />
          <p className={`${s.bajada} ${fx.entrar}`}>
            <Destacado texto={v.bajada} destacado={v.destacado} />
          </p>
          {/* Una sola acción: bajar al formulario. La persona viene de un
              anuncio y ya sabe qué quiere; no hace falta elegir entre botones.
              Es un botón (teclado, lector de pantalla) que no se ve como tal. */}
          <CotizarButton
            valores={{}}
            className={`${s.bajar} ${fx.entrar} ${fx.entrarTarde}`}
          >
            {/* La flecha: una línea larga, como la de un carril, que una luz
                recorre hacia abajo; termina en una punta fina */}
            <span className={`${s.riel} ${fx.riel}`} aria-hidden="true">
              <svg className={s.punta} viewBox="0 0 14 8" width="14" height="8">
                <path d="M1 1l6 6 6-6" />
              </svg>
            </span>
            <span className={s.bajarTexto}>
              {v.invitacion || v.titulo}
              <small>
                {v.invitacionDetalle || "3 pasos · menos de un minuto"}
              </small>
            </span>
          </CotizarButton>
        </div>
      </div>

      {/* En el celular la franja corre sola (marquesina); la copia
          aria-hidden es la que hace que el giro no tenga corte. */}
      <div className={`container ${s.franja} ${fx.franja} ${fx.irsePrimero}`}>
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
