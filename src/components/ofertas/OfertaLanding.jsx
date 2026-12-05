/**
 * Landing de Google Ads: una sola plantilla, con el contenido de cada
 * variante (variantes.js). Estructura del informe de la agencia, sección 3.
 *
 * Server Component: solo la portada con el formulario, los botones "Cotizar"
 * y la barra del celular corren en el navegador.
 */

import Image from "next/image";
import Link from "next/link";
import { CONFIANZA, PASOS_LANDING } from "./variantes";
import { ID_FORMULARIO } from "./elegir";
import Escenario from "./Escenario";
import { opcionesEscena } from "./escena";
import { stockParaLanding } from "./stock";
import OfertaTarjetas from "./OfertaTarjetas";
import BarraCelular from "./BarraCelular";
import styles from "./OfertaLanding.module.css";
import preguntasStyles from "./Preguntas.module.css";

// El mismo logo que el menú del sitio (Nav), sobre fondo oscuro.
const LOGO = "/assets/logos/logos-indiana/indiana-final.webp";

/**
 * `sobreFoto`: transparente encima de la portada (landing). Sin eso, con
 * fondo propio (página de gracias). No lleva botón al formulario: ya está a
 * la vista, y en celular está la barra de abajo.
 */
export function Encabezado({ sobreFoto = false }) {
  return (
    <header
      className={`${styles.encabezado} ${sobreFoto ? styles.encabezadoSobreFoto : ""}`}
    >
      <div
        className={
          sobreFoto
            ? styles.encabezadoInterior
            : `container ${styles.encabezadoInterior}`
        }
      >
        <Image
          src={LOGO}
          alt="Indiana Peugeot"
          width={1080}
          height={380}
          className={styles.logo}
          unoptimized
          loading="eager"
        />
      </div>
    </header>
  );
}

function Confianza() {
  return (
    <section className={styles.confianza} aria-label="Por qué Indiana">
      <ul className={`container ${styles.confianzaLista}`}>
        {CONFIANZA.map((dato) => (
          <li key={dato}>{dato}</li>
        ))}
      </ul>
    </section>
  );
}

export function Pasos({ titulo, pasos }) {
  return (
    <section className={styles.seccion} aria-labelledby="pasos-titulo">
      <div className="container">
        <h2 id="pasos-titulo" className={styles.seccionTitulo}>
          {titulo}
        </h2>
        <ol className={styles.pasos}>
          {pasos.map((p) => (
            <li key={p.titulo} className={styles.paso}>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Preguntas({ preguntas }) {
  return (
    <section className={styles.seccion} aria-labelledby="preguntas-titulo">
      <div className="container">
        <h2 id="preguntas-titulo" className={styles.seccionTitulo}>
          Preguntas frecuentes
        </h2>
        <div className={preguntasStyles.preguntas}>
          {preguntas.map((p) => (
            <details key={p.pregunta} className={preguntasStyles.pregunta}>
              <summary>{p.pregunta}</summary>
              <p>{p.respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Sedes({ sedes, titulo = "Nuestras sedes" }) {
  return (
    <section className={styles.seccion} aria-labelledby="sedes-titulo">
      <div className="container">
        <h2 id="sedes-titulo" className={styles.seccionTitulo}>
          {titulo}
        </h2>
        <ul className={styles.sedes}>
          {sedes.map((s) => (
            <li key={s.nombre} className={styles.sede}>
              <h3>{s.nombre}</h3>
              <a
                href={`https://maps.google.com/maps?q=${encodeURIComponent(s.direccion)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.direccion}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cierre({ v }) {
  return (
    <section className={styles.cierre}>
      <div className="container">
        <h2 className={styles.cierreTitulo}>{v.titulo}</h2>
        <p>{v.bajada}</p>
        <a href={`#${ID_FORMULARIO}`} className={styles.cierreBoton}>
          {v.boton}
        </a>
      </div>
    </section>
  );
}

export function Pie() {
  return (
    <footer className={styles.pie}>
      <div className="container">
        Indiana Peugeot · Concesionario oficial en Tucumán ·{" "}
        <Link href="/">Ir al sitio</Link>
      </div>
    </footer>
  );
}

// Con menos de tres fotos el armado de la portada no se completa, y el stock
// de prueba puede traer un solo auto: en ese caso va sin fotos.
const FOTOS_STOCK_MINIMAS = 3;

async function fotosDelStock(variante) {
  if (variante !== "usados") return [];
  const autos = await stockParaLanding();
  if (autos.length < FOTOS_STOCK_MINIMAS) return [];
  return autos.map((a) => ({
    url: a.fotoPrincipal,
    alt: a.title || "Auto usado del stock",
  }));
}

export default async function OfertaLanding({ variante }) {
  const v = variante;
  const fotosStock = await fotosDelStock(v.slug);
  return (
    <>
      <Encabezado sobreFoto />
      <main>
        <Escenario
          v={v}
          opciones={opcionesEscena(v.slug)}
          fotosStock={fotosStock}
        />
        <Confianza />
        <OfertaTarjetas variante={v.slug} titulo={v.tarjetasTitulo} />
        <Pasos titulo="Cómo funciona" pasos={PASOS_LANDING} />
        <Preguntas preguntas={v.preguntas} />
        <Sedes sedes={v.sedes} />
        <Cierre v={v} />
      </main>
      <Pie />
      <BarraCelular />
    </>
  );
}
