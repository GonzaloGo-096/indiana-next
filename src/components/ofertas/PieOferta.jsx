/**
 * Cierre y pie de las landings en un solo bloque oscuro: una franja con foto
 * oficial y el llamado a la acción, y debajo los datos reales de Indiana
 * (sedes, teléfono, Instagram). Reemplaza a la sección de sedes, que repetía
 * lo mismo.
 *
 * `cierre={false}` en la página de gracias: ahí ya no hace falta pedir nada.
 */

import Image from "next/image";
import Link from "next/link";
import { ID_FORMULARIO } from "./elegir";
import styles from "./PieOferta.module.css";

const LOGO = "/assets/logos/logos-indiana/indiana-final.webp";

const FOTO_CIERRE = {
  url: "https://res.cloudinary.com/drbeomhcu/image/upload/5008-galeria-2-desktop_l17ynv.webp",
  alt: "",
};

const SITIO = [
  { texto: "Autos 0km", href: "/0km" },
  { texto: "Planes de ahorro", href: "/planes" },
  { texto: "Usados", href: "/usados" },
];

function telefonoParaMarcar(texto) {
  // (0381) 421-2000 → +543814212000: sin el 0 de la característica.
  return `tel:+54${texto.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}

function Cierre({ v }) {
  // Usados sin foto: la oficial es un 5008 0km, y quien busca un usado no
  // tiene que ver un auto que no se vende en esa landing (5-dic-2026).
  const conFoto = v.slug !== "usados";
  return (
    <div className={`${styles.cierre} ${conFoto ? "" : styles.cierreSinFoto}`}>
      {conFoto && (
        <div className={styles.cierreFoto}>
          <Image
            src={FOTO_CIERRE.url}
            alt={FOTO_CIERRE.alt}
            fill
            sizes="100vw"
          />
        </div>
      )}
      <div className={`container ${styles.cierreInterior}`}>
        <p className={styles.sobretitulo}>
          Concesionario oficial Peugeot · Tucumán
        </p>
        {/* Distinto de la portada (5-dic-2026): quien llega hasta acá ya leyó
            el título; el cierre responde a la duda que lo hizo bajar. Lo
            inmediato es la llamada, y solo en horario: el formulario se
            contesta después (la pregunta frecuente dice lo mismo). */}
        <h2 className={styles.cierreTitulo}>
          ¿Te quedó alguna duda?{" "}
          <span className={styles.cierreComplemento}>
            Llamanos, te atiende un asesor
          </span>
        </h2>
        <p className={styles.cierreBajada}>
          Atendemos {v.contacto.horario || "en horario comercial"}. Fuera de
          ese horario, dejá tus datos y te contactamos apenas abrimos.{" "}
          <strong>Sin compromiso.</strong>
        </p>
        <div className={styles.acciones}>
          <a href={`#${ID_FORMULARIO}`} className={styles.botonPrincipal}>
            {v.boton} <span aria-hidden="true">→</span>
          </a>
          <a
            href={telefonoParaMarcar(v.contacto.telefono)}
            className={styles.botonSecundario}
          >
            Llamar al {v.contacto.telefono}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PieOferta({ v, cierre = true }) {
  const { telefono, instagram } = v.contacto;
  return (
    <footer className={styles.pie}>
      {cierre && <Cierre v={v} />}

      <div className={`container ${styles.cuerpo}`}>
        <div className={styles.marca}>
          <Image
            src={LOGO}
            alt="Indiana Peugeot"
            width={1080}
            height={380}
            className={styles.logo}
            unoptimized
          />
        </div>

        <div className={styles.columna}>
          <h3 className={styles.columnaTitulo}>Sedes</h3>
          <ul>
            {v.sedes.map((s) => (
              <li key={s.nombre}>
                <span className={styles.sede}>{s.nombre}</span>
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

        <div className={styles.columna}>
          <h3 className={styles.columnaTitulo}>Contacto</h3>
          <ul>
            <li>
              <a href={telefonoParaMarcar(telefono)}>{telefono}</a>
            </li>
            <li>
              <a
                href={`https://instagram.com/${instagram}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{instagram}
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.columna}>
          <h3 className={styles.columnaTitulo}>Conocé más</h3>
          <ul>
            {SITIO.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.texto}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`container ${styles.legal}`}>
        <span>
          © {new Date().getFullYear()} Indiana Peugeot. Las imágenes son
          ilustrativas.
        </span>
        <Link href="/">indiana.com.ar</Link>
      </div>
    </footer>
  );
}
