/**
 * Landing de Google Ads: una sola plantilla, con el contenido de cada
 * variante (variantes.js). Estructura del informe de la agencia, sección 3.
 *
 * Server Component: solo la portada con el formulario, los botones "Cotizar"
 * y la barra del celular corren en el navegador.
 */

import Image from "next/image";
import { CONFIANZA, PASOS_LANDING } from "./variantes";
import Portada from "./Portada";
import Escenario from "./Escenario";
import { opcionesEscena } from "./escena";
import { stockParaLanding } from "./stock";
import OfertaTarjetas from "./OfertaTarjetas";
import ComoFunciona from "./ComoFunciona";
import PieOferta from "./PieOferta";
import BarraCelular from "./BarraCelular";
import styles from "./OfertaLanding.module.css";
import preguntasStyles from "./Preguntas.module.css";

// El mismo logo que el menú del sitio (Nav), sobre fondo oscuro.
const LOGO = "/assets/logos/logos-indiana/indiana-final.webp";

/**
 * Encabezado de la página de gracias. La landing no lo usa: ahí el logo va
 * dentro de la portada (Portada).
 */
export function Encabezado() {
  return (
    <header className={styles.encabezado}>
      <div className={`container ${styles.encabezadoInterior}`}>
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
  const opciones = opcionesEscena(v.slug);
  return (
    <>
      <main>
        {/* Portada y formulario son una sola escena, con el auto de telón */}
        <Escenario v={v} opciones={opciones} fotosStock={fotosStock}>
          <Portada v={v} opciones={opciones} fotosStock={fotosStock} />
        </Escenario>
        <Confianza />
        {/* En 0km y planes los modelos ya están en el formulario (decidido
            el 5-dic-2026); en usados se muestran autos reales del stock. */}
        {v.slug === "usados" && (
          <OfertaTarjetas variante={v.slug} titulo={v.tarjetasTitulo} />
        )}
        <ComoFunciona
          titulo="Cómo funciona"
          bajada="Tres pasos, sin vueltas y sin compromiso."
          pasos={PASOS_LANDING}
        />
        <Preguntas preguntas={v.preguntas} />
      </main>
      <PieOferta v={v} />
      <BarraCelular />
    </>
  );
}
