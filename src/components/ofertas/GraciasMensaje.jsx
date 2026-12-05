"use client";

import { useEffect, useState } from "react";
import WhatsAppLink from "@/components/analytics/WhatsAppLink";
import { CLAVE_GRACIAS } from "./consulta";
import styles from "./Gracias.module.css";

const WHATSAPP = "543816295959";

/** Lo que dejó el formulario en esta pestaña, o null (recarga o entrada directa). */
function leerDatos() {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_GRACIAS) || "null");
  } catch {
    return null;
  }
}

export function mensajePorMedio(datos) {
  if (!datos) return "Un asesor se va a contactar con vos a la brevedad.";
  if (datos.medio === "llamada")
    return `Un asesor te llama al ${datos.celular}.`;
  if (datos.medio === "mail" && datos.email)
    return `Un asesor te escribe a ${datos.email}.`;
  return `Un asesor te escribe por WhatsApp al ${datos.celular}.`;
}

export default function GraciasMensaje({ whatsappMensaje }) {
  const [datos, setDatos] = useState(null);

  // Se lee y se borra: los datos quedan solo para este momento. El borrado va
  // con demora y se cancela al desmontar, así el doble montaje de desarrollo
  // (React Strict Mode) no se queda sin datos en la segunda lectura.
  useEffect(() => {
    // Leer sessionStorage solo es posible después de montar: no hay forma de
    // tenerlo en el primer render sin que el servidor y el navegador difieran.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDatos(leerDatos());
    const borrar = setTimeout(() => {
      try {
        sessionStorage.removeItem(CLAVE_GRACIAS);
      } catch {
        // Sin sessionStorage no había nada guardado.
      }
    }, 1000);
    return () => clearTimeout(borrar);
  }, []);

  const href = `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(whatsappMensaje)}`;

  return (
    <div className={styles.tarjeta}>
      <span className={styles.icono} aria-hidden>
        ✓
      </span>
      <h1 className={styles.titulo}>
        {datos?.nombre ? `¡Gracias, ${datos.nombre}!` : "¡Gracias!"}
      </h1>
      <p className={styles.mensaje}>
        {mensajePorMedio(datos)} Te respondemos en horario comercial.
      </p>
      <WhatsAppLink
        href={href}
        componentId="whatsapp-oferta-gracias"
        className={styles.whatsapp}
      >
        Adelantar la charla por WhatsApp
      </WhatsAppLink>
    </div>
  );
}
