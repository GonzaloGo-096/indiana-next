"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createLogger } from "@/lib/logger";
import { analyticsAceptada } from "@/lib/analytics/consent";
import { newLeadRef } from "@/lib/analytics/leadRef";
import { medirEnvio, medirError } from "./medicion";
import { campanaDe } from "./campana";
import { CAMPO_TRAMPA, CLAVE_GRACIAS, ENDPOINT_CONSULTA } from "./consulta";

const log = createLogger("ofertas:formulario");

const ERROR_GENERAL =
  "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.";

/** Lo que necesita la página de gracias, solo en esta pestaña (ver CLAVE_GRACIAS). */
function guardarParaGracias({ nombre, medio, celular, email }) {
  try {
    const primerNombre = nombre.trim().split(/\s+/)[0];
    sessionStorage.setItem(
      CLAVE_GRACIAS,
      JSON.stringify({ nombre: primerNombre, medio, celular, email })
    );
  } catch {
    // Sin sessionStorage la página de gracias muestra el mensaje general.
  }
}

/**
 * Envío del formulario de la landing: suma la campaña del anuncio y el campo
 * trampa, y si sale bien lleva a la página de gracias. Lo mide en GA4
 * (medicion.js): enviada o fallida. Con la medición aceptada suma un código de
 * referencia que va a Tecnom y a GA4, como el de los WhatsApp (leadRef.js).
 */
export function useEnvio(variante) {
  const router = useRouter();
  const campana = useRef("");
  const trampa = useRef(null);
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState("");

  useEffect(() => {
    campana.current = campanaDe(window.location.search);
  }, []);

  async function enviar(datos) {
    setEnviando(true);
    setErrorEnvio("");
    const referencia = analyticsAceptada() ? newLeadRef() : undefined;
    try {
      const res = await fetch(ENDPOINT_CONSULTA, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...datos,
          variante,
          campana: campana.current,
          referencia,
          [CAMPO_TRAMPA]: trampa.current?.value || "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        medirError(variante, res.status);
        setErrorEnvio(json.error || ERROR_GENERAL);
        return;
      }
      // Un robot (campo trampa lleno) recibe "ok" igual: no es un contacto
      if (!trampa.current?.value) medirEnvio(variante, datos, referencia);
      guardarParaGracias(datos);
      router.push(`/ofertas/${variante}/gracias`);
    } catch (error) {
      log.error("Falló el envío del formulario de la landing", {
        variante,
        mensaje: error?.message,
      });
      medirError(variante, 0);
      setErrorEnvio(ERROR_GENERAL);
    } finally {
      setEnviando(false);
    }
  }

  return { enviar, enviando, errorEnvio, trampa };
}
