/**
 * Tarjetas de cada landing: modelos 0km, planes vigentes o autos del stock.
 * "Cotizar" completa el formulario con esa opción (CotizarButton).
 *
 * Los usados se piden al backend en el servidor (stock.js): si el backend
 * falla, la sección no aparece y la landing sigue funcionando.
 */

import Image from "next/image";
import {
  getAllModelos,
  getModelo,
  getHomeCeroKmCardImage,
} from "@/data/modelos";
import { getAllPlanes, extraerModeloBase } from "@/data/planes";
import { formatPrice, formatKilometraje, formatYear } from "@/utils/formatters";
import CotizarButton from "./CotizarButton";
import { stockParaLanding } from "./stock";
import base from "./OfertaLanding.module.css";
import styles from "./Tarjetas.module.css";

/** `foto`: imagen que llena el recuadro (autos del stock), no un auto recortado. */
function Tarjeta({ imagen, titulo, detalle, precio, valores, foto = false }) {
  return (
    <li className={styles.tarjeta}>
      <div
        className={`${styles.tarjetaImagen} ${foto ? styles.tarjetaFoto : ""}`}
      >
        {imagen?.url && (
          <Image
            src={imagen.url}
            alt={imagen.alt || titulo}
            fill
            sizes="(max-width: 768px) 80vw, 280px"
          />
        )}
      </div>
      <div className={styles.tarjetaCuerpo}>
        <h3 className={styles.tarjetaTitulo}>{titulo}</h3>
        {detalle && <p className={styles.tarjetaDetalle}>{detalle}</p>}
        {precio && (
          <p className={styles.tarjetaPrecio}>
            <span>Cuota desde</span> {precio}
          </p>
        )}
        <CotizarButton valores={valores} className={styles.tarjetaBoton}>
          Cotizar <span aria-hidden="true">→</span>
        </CotizarButton>
      </div>
    </li>
  );
}

function tarjetas0km() {
  return getAllModelos().map((m) => (
    <Tarjeta
      key={m.slug}
      imagen={getHomeCeroKmCardImage(m)}
      titulo={`Peugeot ${m.nombre}`}
      valores={{ modelo: m.slug }}
    />
  ));
}

function tarjetasPlanes() {
  return getAllPlanes().map((p) => (
    <Tarjeta
      key={p.id}
      // La foto es la del modelo del plan, la misma que en las tarjetas de 0km.
      imagen={getHomeCeroKmCardImage(
        getModelo(extraerModeloBase(p.modelos[0]))
      )}
      titulo={p.plan}
      detalle={p.modelos[0]}
      precio={formatPrice(p.cuotas_desde)}
      valores={{ plan: p.id }}
    />
  ));
}

async function tarjetasUsados() {
  const autos = await stockParaLanding();
  return autos.map((a) => {
    const anio = formatYear(a.anio || a.año);
    const nombre = [a.title, a.version, anio].filter(Boolean).join(" ");
    return (
      <Tarjeta
        key={a.id}
        imagen={{ url: a.fotoPrincipal, alt: nombre }}
        titulo={a.title}
        detalle={[anio, formatKilometraje(a.kilometraje || a.kms)]
          .filter(Boolean)
          .join(" · ")}
        valores={{ tipo: "stock", autoStock: nombre }}
        foto
      />
    );
  });
}

const POR_VARIANTE = {
  "0km": tarjetas0km,
  "plan-ahorro": tarjetasPlanes,
  usados: tarjetasUsados,
};

export default async function OfertaTarjetas({ variante, titulo }) {
  const armar = POR_VARIANTE[variante];
  const tarjetas = armar ? await armar() : null;
  if (!tarjetas || tarjetas.length === 0) return null;

  return (
    <section className={base.seccion} aria-labelledby="tarjetas-titulo">
      <div className="container">
        <h2 id="tarjetas-titulo" className={base.seccionTitulo}>
          {titulo}
        </h2>
        <ul className={styles.tarjetas}>{tarjetas}</ul>
      </div>
    </section>
  );
}
