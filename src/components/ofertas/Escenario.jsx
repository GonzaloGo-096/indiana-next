"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import OfertaForm from "./OfertaForm";
import styles from "./Escenario.module.css";

/**
 * Portada con foto real a pantalla completa y el formulario al costado, como
 * los sitios oficiales (Peugeot Argentina, Line Up, Ruiz; investigación del
 * 4-dic-2026). La foto cambia según lo que la persona elige en el formulario.
 *
 * Al cambiar, la foto anterior queda debajo mientras la nueva aparece: así
 * nunca se ve un hueco mientras carga.
 */
function FotoDeFondo({ foto }) {
  const [mostrada, setMostrada] = useState(foto);
  const [previa, setPrevia] = useState(null);
  if (foto?.url !== mostrada?.url) {
    setPrevia(mostrada);
    setMostrada(foto);
  }
  const primera = previa === null;

  return (
    <div className={styles.fondo}>
      {previa && (
        <Image
          src={previa.url}
          alt=""
          fill
          sizes="(max-width: 991px) 100vw, 64vw"
          className={styles.foto}
          style={{ objectPosition: previa.foco }}
        />
      )}
      {mostrada && (
        <Image
          key={mostrada.url}
          src={mostrada.url}
          alt={mostrada.alt}
          fill
          sizes="(max-width: 991px) 100vw, 64vw"
          preload={primera}
          loading={primera ? undefined : "eager"}
          className={`${styles.foto} ${primera ? "" : styles.fotoEntra}`}
          style={{ objectPosition: mostrada.foco }}
        />
      )}
    </div>
  );
}

/** Usados: no hay un auto que elegir, se muestran fotos reales del stock. */
function FotosDelStock({ fotos }) {
  return (
    <div className={`${styles.fondo} ${styles.stock}`}>
      {fotos.slice(0, 3).map((f, i) => (
        <div key={f.url} className={styles.stockFoto}>
          <Image
            src={f.url}
            alt={f.alt}
            fill
            sizes="(max-width: 991px) 34vw, 22vw"
            preload={i === 0}
          />
        </div>
      ))}
    </div>
  );
}

function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
      className={styles.check}
    >
      <path
        d="M3 8.5l3 3 7-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// El mismo logo que el menú del sitio, sobre fondo oscuro.
const LOGO = "/assets/logos/logos-indiana/indiana-final.webp";

export default function Escenario({ v, opciones, fotosStock = [] }) {
  const [eleccion, setEleccion] = useState("");
  const alElegir = useCallback((valor) => setEleccion(valor || ""), []);

  const conFoto = opciones.filter((o) => o.foto);
  const elegida = conFoto.find((o) => o.value === eleccion);
  const enEscena = elegida || conFoto.find((o) => o.foto.inicial) || conFoto[0];
  const hayFoto = Boolean(enEscena) || fotosStock.length > 0;

  return (
    <section className={styles.escenario}>
      <div className={`${styles.visual} ${hayFoto ? "" : styles.sinFoto}`}>
        <header className={styles.marca}>
          <Image
            src={LOGO}
            alt="Indiana Peugeot"
            width={1080}
            height={380}
            className={styles.logo}
            unoptimized
            loading="eager"
          />
          <span className={styles.marcaTexto}>
            Concesionario oficial Peugeot
            <br />
            Tucumán
          </span>
        </header>

        {enEscena ? (
          <FotoDeFondo foto={enEscena.foto} />
        ) : (
          hayFoto && <FotosDelStock fotos={fotosStock} />
        )}

        <div className={styles.texto}>
          <h1 className={styles.titulo}>{v.subtitulo}</h1>
          <p className={styles.bajada}>{v.bajada}</p>
        </div>

        <div className={styles.base}>
          {elegida && (
            <p className={styles.elegida} key={elegida.value}>
              <strong>{elegida.label}</strong>
              <span>
                {elegida.precio ? `Cuota desde ${elegida.precio}` : elegida.uso}
              </span>
            </p>
          )}

          <ul className={styles.beneficios}>
            {v.beneficios.map((b) => (
              <li key={b}>
                <Check />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.panel}>
        <OfertaForm
          variante={v.slug}
          titulo={v.titulo}
          boton={v.boton}
          opciones={opciones}
          onEleccion={alElegir}
        />
      </div>
    </section>
  );
}
