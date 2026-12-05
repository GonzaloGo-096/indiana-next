/**
 * Portada de las landings: texto a la izquierda y la foto oficial en un marco
 * a la derecha, sobre un fondo hecho con la misma foto muy desenfocada. Así
 * el color de la página sale del auto y el diseño queda limpio, sin velos
 * oscuros (decidido el 5-dic-2026, opción "fondo ambiente").
 *
 * No lleva el formulario: está en la sección siguiente, y los botones bajan
 * hasta él. Es un componente de servidor: llega armado, sin JavaScript.
 */

import Image from "next/image";
import CotizarButton from "./CotizarButton";
import { Ic } from "./iconos";
import s from "./Portada.module.css";
import m from "./PortadaMarco.module.css";

// El logo es blanco sobre transparente; en la portada clara se pinta de negro (CSS).
const LOGO = "/assets/logos/logos-indiana/indiana-final.webp";

/** La foto de la portada: la marcada como inicial, o la primera con foto. */
export function fotoInicial(opciones) {
  const conFoto = opciones.filter((o) => o.foto);
  return (conFoto.find((o) => o.foto.inicial) || conFoto[0])?.foto || null;
}

function Marco({ foto, fotosStock }) {
  if (foto) {
    return (
      <figure className={m.marco}>
        <Image
          src={foto.url}
          alt={foto.alt}
          fill
          sizes="(max-width: 991px) 100vw, 50vw"
          preload
          className={m.foto}
          style={{ objectPosition: foto.foco }}
        />
        <Chip />
      </figure>
    );
  }
  if (fotosStock.length === 0) return null;
  return (
    <figure className={`${m.marco} ${m.mosaico}`}>
      {fotosStock.slice(0, 3).map((f, i) => (
        <div key={f.url} className={m.mosaicoFoto}>
          <Image
            src={f.url}
            alt={f.alt}
            fill
            sizes="(max-width: 991px) 50vw, 25vw"
            preload={i === 0}
          />
        </div>
      ))}
      <Chip />
    </figure>
  );
}

function Chip() {
  return (
    <figcaption className={m.chip}>
      <span className={m.chipIcono}>
        <Ic nombre="check" width="16" height="16" strokeWidth="2.6" />
      </span>
      <span>
        <strong>Concesionario oficial</strong>
        <small>Peugeot · Tucumán</small>
      </span>
    </figcaption>
  );
}

export default function Portada({ v, opciones, fotosStock = [] }) {
  const foto = fotoInicial(opciones);
  const fondo = foto || fotosStock[0];
  const conVisual = Boolean(foto) || fotosStock.length > 0;

  return (
    <section className={s.portada}>
      <div className={s.ambiente} aria-hidden="true">
        {fondo && (
          <Image
            src={fondo.url}
            alt=""
            fill
            sizes="30vw"
            className={s.ambienteFoto}
          />
        )}
      </div>

      <div className={`container ${s.interior}`}>
        <header className={s.marca}>
          <Image
            src={LOGO}
            alt="Indiana Peugeot"
            width={1080}
            height={380}
            className={s.logo}
            unoptimized
            loading="eager"
          />
        </header>

        <div className={`${s.grilla} ${conVisual ? "" : s.sinVisual}`}>
          <div className={s.texto}>
            <p className={s.sobretitulo}>
              <span className={s.punto} aria-hidden="true" />
              Concesionario oficial Peugeot · Tucumán
            </p>
            <h1 className={s.titulo}>{v.subtitulo}</h1>
            <p className={s.bajada}>{v.bajada}</p>
            <div className={s.acciones}>
              <CotizarButton valores={{}} className={s.principal}>
                {v.titulo}
                <span className={s.flecha} aria-hidden="true">
                  ↓
                </span>
              </CotizarButton>
              <CotizarButton
                valores={{ medio: "llamada" }}
                className={s.secundario}
              >
                <Ic nombre="telefono" width="18" height="18" />
                Que me llamen
              </CotizarButton>
            </div>
            <ul className={s.beneficios}>
              {v.beneficios.map((b) => (
                <li key={b}>
                  <Ic nombre="check" width="16" height="16" strokeWidth="2.4" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {conVisual && <Marco foto={foto} fotosStock={fotosStock} />}
        </div>
      </div>
    </section>
  );
}
