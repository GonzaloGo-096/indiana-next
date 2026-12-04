/**
 * Página de gracias de las landings (sección 6 del informe de la agencia).
 * El saludo con nombre lo arma GraciasMensaje en el navegador; si se entra
 * directo o se recarga, muestra el mensaje general.
 */

import { PASOS_GRACIAS } from "./variantes";
import { Encabezado, Pasos, Pie, Sedes } from "./OfertaLanding";
import GraciasMensaje from "./GraciasMensaje";
import styles from "./Gracias.module.css";

export default function GraciasOferta({ variante }) {
  return (
    <>
      <Encabezado conBoton={false} />
      <main>
        <section className={styles.portada}>
          <div className="container">
            <GraciasMensaje whatsappMensaje={variante.whatsappMensaje} />
          </div>
        </section>
        <Pasos titulo="Qué sigue" pasos={PASOS_GRACIAS} />
        <Sedes sedes={variante.sedes} titulo="¿Preferís venir en persona?" />
      </main>
      <Pie />
    </>
  );
}
