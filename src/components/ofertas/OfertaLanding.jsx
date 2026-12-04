/**
 * Landing de Google Ads: una sola plantilla, con el contenido de cada
 * variante (variantes.js). Estructura del informe de la agencia, sección 3.
 *
 * Server Component: solo el formulario, los botones "Cotizar" y la barra del
 * celular corren en el navegador.
 */

import Image from "next/image";
import Link from "next/link";
import { CONFIANZA, PASOS_LANDING } from "./variantes";
import { ID_FORMULARIO } from "./elegir";
import OfertaForm from "./OfertaForm";
import OfertaTarjetas from "./OfertaTarjetas";
import BarraCelular from "./BarraCelular";
import styles from "./OfertaLanding.module.css";

// El mismo logo que el menú del sitio (Nav), sobre fondo oscuro.
const LOGO = "/assets/logos/logos-indiana/indiana-final.webp";

export function Encabezado({ conBoton = true }) {
  return (
    <header className={styles.encabezado}>
      <div className={`container ${styles.encabezadoInterior}`}>
        <Image src={LOGO} alt="Indiana Peugeot" width={1080} height={380} className={styles.logo} unoptimized priority />
        {conBoton && (
          <a href={`#${ID_FORMULARIO}`} className={styles.encabezadoBoton}>
            Hablar con un asesor
          </a>
        )}
      </div>
    </header>
  );
}

function Portada({ v }) {
  return (
    <section className={styles.portada}>
      <div className={`container ${styles.portadaInterior}`}>
        <div className={styles.portadaTexto}>
          <p className={styles.sobretitulo}>Concesionario oficial Peugeot · Tucumán</p>
          <h1 className={styles.portadaTitulo}>{v.subtitulo}</h1>
          <ul className={styles.beneficios}>
            {v.beneficios.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <OfertaForm variante={v.slug} titulo={v.titulo} bajada={v.bajada} boton={v.boton} />
      </div>
    </section>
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
        <div className={styles.preguntas}>
          {preguntas.map((p) => (
            <details key={p.pregunta} className={styles.pregunta}>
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

export default function OfertaLanding({ variante }) {
  const v = variante;
  return (
    <>
      <Encabezado />
      <main>
        <Portada v={v} />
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
