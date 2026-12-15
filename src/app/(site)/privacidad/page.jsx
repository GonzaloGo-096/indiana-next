/**
 * /privacidad: política de privacidad.
 *
 * Versión provisoria (15-dic-2026): lo que el sitio hace de verdad
 * (formularios, código de referencia, medición con consentimiento), con
 * Indiana nombrada por sus sedes y el teléfono como contacto. Falta sumar
 * razón social, CUIT, domicilio legal y un mail cuando Indiana los pase, y
 * que la revise su abogado (docs/PLAN.md, D1). Hasta entonces va sin indexar.
 *
 * Cookies, comprobado en indiana.com.ar el 15-dic-2026: al rechazar, las
 * etiquetas de Google (las nuestras y las de la agencia) mandan avisos sin
 * cookies (modo de consentimiento, gcs=G100) y Meta no manda eventos. Ojo: las
 * cookies _ga_ siguieron actualizándose en esa prueba (perfil con datos
 * viejos), por eso el texto no promete "sin cookies": repetir en limpio. Si la
 * agencia cambia sus etiquetas, volver a comprobarlo antes de tocar el texto.
 *
 * Postulaciones afuera a propósito: hoy el formulario de empleo no guarda ni
 * envía el CV (api/careers, TODO). Se suman cuando eso funcione.
 *
 * La leyenda del final es la que exige la Disposición 10/2008 de la Ley 25.326.
 */

import { absoluteUrl } from "@/lib/site-url";
import styles from "./privacidad.module.css";

export const metadata = {
  title: "Política de privacidad",
  description:
    "Qué datos personales recibe Indiana desde este sitio, para qué los usa y cómo ejercer tus derechos.",
  alternates: { canonical: absoluteUrl("/privacidad") },
  // Provisoria: sin indexar hasta que la apruebe Indiana
  robots: { index: false, follow: true },
};

const TELEFONO = "(0381) 421-2000";
const TELEFONO_MARCAR = "tel:+543814212000";

export default function PrivacidadPage() {
  return (
    <main className={`container ${styles.pagina}`}>
      <h1 className={styles.titulo}>Política de privacidad</h1>
      <p className={styles.actualizado}>
        Última actualización: 15 de diciembre de 2026
      </p>

      <section>
        <h2>Quién es responsable de tus datos</h2>
        <p>
          Indiana, concesionario oficial Peugeot en Tucumán, con sedes en Salta
          160 (San Miguel de Tucumán) y Av. Aconquija y Bascary (Yerba Buena).
          Para cualquier consulta sobre tus datos llamanos al{" "}
          <a href={TELEFONO_MARCAR}>{TELEFONO}</a>.
        </p>
      </section>

      <section>
        <h2>Qué datos recibimos</h2>
        <ul>
          <li>
            <strong>Formularios de consulta.</strong> Tu nombre, celular, email
            (si lo dejás), cómo preferís que te contactemos y lo que elegiste:
            el modelo, el plan, el tipo de auto, la forma de pago o el auto que
            entregás.
          </li>
          <li>
            <strong>De qué anuncio llegaste.</strong> Los parámetros de la
            dirección de la campaña (por ejemplo utm_source o gclid), para saber
            qué publicidad funciona.
          </li>
          <li>
            <strong>Código de referencia.</strong> Si aceptás la medición, al
            escribirnos por WhatsApp o mandar una consulta se genera un código
            corto (por ejemplo &quot;Ref. web K7Q2M&quot;). Sirve para saber
            desde qué página y campaña nos contactaste. Si no aceptás, no se
            genera.
          </li>
        </ul>
      </section>

      <section>
        <h2>Para qué los usamos</h2>
        <p>
          Para responder tu consulta por el medio que elegiste y preparar una
          propuesta. No los vendemos ni los usamos para otra cosa.
        </p>
      </section>

      <section>
        <h2>Con quién los compartimos</h2>
        <ul>
          <li>
            <strong>Tecnom</strong>, el sistema donde nuestros asesores
            registran y siguen cada consulta.
          </li>
          <li>
            <strong>Google</strong> (Google Analytics y Google Ads) y{" "}
            <strong>Meta</strong>, para medir las visitas y la publicidad.
            Reciben datos de navegación, nunca tu nombre, celular ni email.
          </li>
        </ul>
      </section>

      <section>
        <h2>Cookies y medición</h2>
        <p>
          Al entrar te preguntamos si aceptás la medición. Si la rechazás, Meta
          no recibe datos y Google funciona en modo limitado: recibe solo
          avisos básicos de la visita y no los usa para mostrarte publicidad.
          El sitio funciona igual. Podés cambiar tu elección
          borrando los datos del sitio en tu navegador.
        </p>
      </section>

      <section>
        <h2>Cuánto tiempo los guardamos</h2>
        <p>
          Mientras hagan falta para atender tu consulta y su seguimiento. Si
          querés que los borremos antes, pedínoslo.
        </p>
      </section>

      <section>
        <h2>Tus derechos</h2>
        <p>
          Podés pedir ver, corregir o borrar tus datos llamando al{" "}
          <a href={TELEFONO_MARCAR}>{TELEFONO}</a>.
        </p>
        <p className={styles.leyenda}>
          El titular de los datos personales tiene la facultad de ejercer el
          derecho de acceso a los mismos en forma gratuita a intervalos no
          inferiores a seis meses, salvo que se acredite un interés legítimo al
          efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley
          Nº 25.326. La Agencia de Acceso a la Información Pública, en su
          carácter de Órgano de Control de la Ley Nº 25.326, tiene la atribución
          de atender las denuncias y reclamos que interpongan quienes resulten
          afectados en sus derechos por incumplimiento de las normas vigentes en
          materia de protección de datos personales.
        </p>
      </section>
    </main>
  );
}
