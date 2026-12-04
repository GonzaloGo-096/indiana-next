/**
 * Tarjetas de cada landing: modelos 0km, planes vigentes o autos del stock.
 * "Cotizar" completa el formulario con esa opción (CotizarButton).
 *
 * Los usados se piden al backend en el servidor, como en el inicio
 * (HomeUsadosCarouselServer): si el backend falla, la sección no aparece y la
 * landing sigue funcionando, porque el formulario no depende del stock.
 */

import Image from "next/image";
import { unstable_rethrow } from "next/navigation";
import { getAllModelos, getModelo, getHomeCeroKmCardImage } from "@/data/modelos";
import { getAllPlanes, extraerModeloBase } from "@/data/planes";
import { vehiclesService } from "@/lib/services/vehiclesApi.server";
import { mapVehiclesPage } from "@/lib/mappers/vehicleMapper";
import { sinVendidos } from "@/utils/vehicleEstado";
import { formatPrice, formatKilometraje, formatYear } from "@/utils/formatters";
import { createLogger } from "@/lib/logger";
import CotizarButton from "./CotizarButton";
import base from "./OfertaLanding.module.css";
import styles from "./Tarjetas.module.css";

const log = createLogger("ofertas:tarjetas");
const USADOS_EN_LANDING = 6;

function Tarjeta({ imagen, titulo, detalle, precio, valores }) {
  return (
    <li className={styles.tarjeta}>
      <div className={styles.tarjetaImagen}>
        {imagen?.url && (
          <Image src={imagen.url} alt={imagen.alt || titulo} fill sizes="(max-width: 768px) 80vw, 280px" />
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
        <CotizarButton valores={valores} className={styles.tarjetaBoton} />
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
      imagen={getHomeCeroKmCardImage(getModelo(extraerModeloBase(p.modelos[0])))}
      titulo={p.plan}
      detalle={p.modelos[0]}
      precio={formatPrice(p.cuotas_desde)}
      valores={{ plan: p.id }}
    />
  ));
}

async function tarjetasUsados() {
  let autos = [];
  try {
    const data = await vehiclesService.getVehicles({ limit: USADOS_EN_LANDING * 2, cursor: 1 });
    autos = sinVendidos(mapVehiclesPage(data, 1).vehicles || []).slice(0, USADOS_EN_LANDING);
  } catch (error) {
    unstable_rethrow(error);
    log.error("No se pudo traer el stock para la landing de usados:", error?.message || error);
    return null;
  }

  return autos.map((a) => {
    const anio = formatYear(a.anio || a.año);
    const nombre = [a.title, a.version, anio].filter(Boolean).join(" ");
    return (
      <Tarjeta
        key={a.id}
        imagen={{ url: a.fotoPrincipal, alt: nombre }}
        titulo={a.title}
        detalle={[anio, formatKilometraje(a.kilometraje || a.kms)].filter(Boolean).join(" · ")}
        valores={{ tipo: "stock", autoStock: nombre }}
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
