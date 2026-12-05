/**
 * Página de gracias de las landings (sección 6 del informe de la agencia).
 * El saludo con nombre lo arma GraciasMensaje en el navegador; si se entra
 * directo o se recarga, muestra el mensaje general.
 */

import { pasosGracias } from "./variantes";
import { Encabezado } from "./OfertaLanding";
import ComoFunciona from "./ComoFunciona";
import PieOferta from "./PieOferta";
import GraciasMensaje from "./GraciasMensaje";
import styles from "./Gracias.module.css";

export default function GraciasOferta({ variante }) {
  return (
    <>
      <Encabezado />
      <main>
        <section className={styles.portada}>
          <div className="container">
            <GraciasMensaje whatsappMensaje={variante.whatsappMensaje} />
          </div>
        </section>
        <ComoFunciona titulo="Qué sigue" pasos={pasosGracias(variante)} />
      </main>
      <PieOferta v={variante} cierre={false} />
    </>
  );
}
