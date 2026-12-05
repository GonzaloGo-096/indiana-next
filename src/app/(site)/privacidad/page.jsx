/**
 * /privacidad: política de privacidad.
 *
 * BORRADOR (5-dic-2026): lo armamos con lo que el sitio hace de verdad
 * (formularios, código de referencia, medición con consentimiento). Falta
 * que lo revise un abogado de Indiana (docs/PLAN.md, D1) y completar los
 * datos marcados. Hasta entonces va sin indexar.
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
  // Borrador: sin indexar hasta que lo apruebe Indiana
  robots: { index: false, follow: true },
};

const A_COMPLETAR = (texto) => (
  <mark className={styles.pendiente}>[a completar: {texto}]</mark>
);

export default function PrivacidadPage() {
  return (
    <main className={`container ${styles.pagina}`}>
      <h1 className={styles.titulo}>Política de privacidad</h1>
      <p className={styles.actualizado}>
        Última actualización: {A_COMPLETAR("fecha de aprobación")}
      </p>

      <section>
        <h2>Quién es responsable de tus datos</h2>
        <p>
          Indiana ({A_COMPLETAR("razón social y CUIT")}), concesionario oficial
          Peugeot en Tucumán, con domicilio en {A_COMPLETAR("domicilio legal")}.
          Para cualquier consulta sobre tus datos escribinos a{" "}
          {A_COMPLETAR("correo de contacto")}.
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
          Para responder tu consulta por el medio que elegiste, preparar una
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
            <strong>Meta</strong>, solo si aceptás la medición en el aviso de
            cookies. Reciben datos de navegación, nunca tu nombre, celular ni
            email.
          </li>
        </ul>
      </section>

      <section>
        <h2>Cookies y medición</h2>
        <p>
          Al entrar te preguntamos si aceptás la medición. Si la rechazás,
          nuestra medición no guarda cookies de análisis ni de publicidad y el
          sitio funciona igual.{" "}
          {A_COMPLETAR(
            "confirmar con la agencia que sus etiquetas también respetan el rechazo"
          )}{" "}
          Podés cambiar tu elección borrando los datos del sitio en tu
          navegador.
        </p>
      </section>

      <section>
        <h2>Cuánto tiempo los guardamos</h2>
        <p>{A_COMPLETAR("plazo de conservación de las consultas")}</p>
      </section>

      <section>
        <h2>Tus derechos</h2>
        <p>
          Podés pedir ver, corregir o borrar tus datos escribiendo a{" "}
          {A_COMPLETAR("correo de contacto")}.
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
