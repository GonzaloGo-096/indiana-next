/**
 * Paso a paso con fotos oficiales de Peugeot. Los efectos (la línea que se
 * llena, las fotos que se desplazan al bajar) son de CSS, sin JavaScript: si
 * el navegador no los soporta, se ve todo quieto y completo.
 */

import Image from "next/image";
import styles from "./ComoFunciona.module.css";

export default function ComoFunciona({ titulo, bajada, pasos }) {
  return (
    <section className={styles.seccion} aria-labelledby="pasos-titulo">
      <div className="container">
        <div className={styles.cabecera}>
          <h2 id="pasos-titulo" className={styles.titulo}>
            {titulo}
          </h2>
          {bajada && <p className={styles.bajada}>{bajada}</p>}
        </div>

        {/* La línea va fuera de la lista: dentro de un <ol> solo puede haber <li>. */}
        <div className={styles.recorrido}>
          <span className={styles.linea} aria-hidden="true" />
          <ol className={styles.lista}>
            {pasos.map((p, i) => (
              <li key={p.titulo} className={styles.paso}>
                <figure className={styles.foto}>
                  {p.foto && (
                    <Image
                      src={p.foto.url}
                      alt={p.foto.alt}
                      fill
                      style={
                        p.foto.foco
                          ? { objectPosition: p.foto.foco }
                          : undefined
                      }
                      sizes="(max-width: 767px) 80vw, 30vw"
                    />
                  )}
                  <span className={styles.numero} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </figure>
                <h3 className={styles.pasoTitulo}>{p.titulo}</h3>
                <p className={styles.pasoTexto}>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
