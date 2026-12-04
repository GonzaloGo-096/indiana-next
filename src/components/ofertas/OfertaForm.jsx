"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ofertaSchema } from "@/schemas/ofertaSchema";
import { createLogger } from "@/lib/logger";
import { Botonera, Campo, Texto } from "./campos";
import CamposVariante, { VALORES_INICIALES } from "./CamposVariante";
import { MEDIOS } from "./opciones";
import { campanaDe } from "./campana";
import { CAMPO_TRAMPA, CLAVE_GRACIAS, ENDPOINT_CONSULTA } from "./consulta";
import { EVENTO_ELEGIR, ID_FORMULARIO } from "./elegir";
import styles from "./OfertaForm.module.css";

const log = createLogger("ofertas:formulario");

const ERROR_GENERAL =
  "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.";

/** Lo que necesita la página de gracias, solo en esta pestaña (ver CLAVE_GRACIAS). */
function guardarParaGracias({ nombre, medio, celular, email }) {
  try {
    const primerNombre = nombre.trim().split(/\s+/)[0];
    sessionStorage.setItem(
      CLAVE_GRACIAS,
      JSON.stringify({ nombre: primerNombre, medio, celular, email }),
    );
  } catch {
    // Sin sessionStorage la página de gracias muestra el mensaje general.
  }
}

export default function OfertaForm({ variante, titulo, bajada, boton }) {
  const router = useRouter();
  const campana = useRef("");
  const trampa = useRef(null);
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState("");

  const schema = useMemo(() => ofertaSchema(variante), [variante]);
  const { register, handleSubmit, setValue, watch, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      nombre: "",
      celular: "",
      medio: "whatsapp",
      email: "",
      ...VALORES_INICIALES[variante],
    },
  });
  const { errors } = formState;
  const medio = watch("medio");

  // La campaña viene en la dirección con la que se entró desde el anuncio.
  useEffect(() => {
    campana.current = campanaDe(window.location.search);
  }, []);

  useEffect(() => {
    function alElegir(e) {
      for (const [campo, valor] of Object.entries(e.detail || {})) {
        setValue(campo, valor, { shouldDirty: true });
      }
    }
    window.addEventListener(EVENTO_ELEGIR, alElegir);
    return () => window.removeEventListener(EVENTO_ELEGIR, alElegir);
  }, [setValue]);

  async function enviar(datos) {
    setEnviando(true);
    setErrorEnvio("");
    try {
      const res = await fetch(ENDPOINT_CONSULTA, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...datos,
          variante,
          campana: campana.current,
          [CAMPO_TRAMPA]: trampa.current?.value || "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setErrorEnvio(json.error || ERROR_GENERAL);
        return;
      }
      guardarParaGracias(datos);
      router.push(`/ofertas/${variante}/gracias`);
    } catch (error) {
      log.error("Falló el envío del formulario de la landing", {
        variante,
        mensaje: error?.message,
      });
      setErrorEnvio(ERROR_GENERAL);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form
      id={ID_FORMULARIO}
      className={styles.formulario}
      onSubmit={handleSubmit(enviar)}
      noValidate
    >
      <h2 className={styles.titulo}>{titulo}</h2>
      <p className={styles.bajada}>{bajada}</p>

      <div className={styles.asesores}>
        <div className={styles.avatares} aria-hidden>
          <span /> <span /> <span />
        </div>
        <p>
          <strong>Te atiende un asesor de Indiana.</strong> Personas de acá, en San Miguel y
          Yerba Buena.
        </p>
      </div>

      <div className={styles.fila}>
        <Campo id="nombre" label="Nombre" error={errors.nombre?.message}>
          <Texto id="nombre" register={register} error={errors.nombre} autoComplete="given-name" />
        </Campo>
        <Campo id="celular" label="Celular (con característica)" error={errors.celular?.message}>
          <Texto
            id="celular"
            register={register}
            error={errors.celular}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="381 555 1234"
          />
        </Campo>
      </div>

      <CamposVariante variante={variante} register={register} errors={errors} watch={watch} />

      <Botonera
        name="medio"
        legend="¿Cómo preferís que te contactemos?"
        opciones={MEDIOS}
        register={register}
        valorActual={medio}
      />

      <Campo id="email" label="Email" error={errors.email?.message} opcional={medio !== "mail"}>
        <Texto
          id="email"
          register={register}
          error={errors.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="nombre@mail.com"
        />
      </Campo>

      {/* Campo trampa: fuera de la vista y del teclado; solo un robot lo llena. */}
      <div className={styles.trampa} aria-hidden>
        <label>
          Sitio web
          <input ref={trampa} type="text" name={CAMPO_TRAMPA} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {errorEnvio && (
        <p className={styles.errorEnvio} role="alert">
          {errorEnvio}
        </p>
      )}

      <button type="submit" className={styles.enviar} disabled={enviando}>
        {enviando ? "Enviando..." : boton}
      </button>
      <p className={styles.privacidad}>
        Tus datos solo los usa Indiana para contactarte, por el medio que elijas.
      </p>
    </form>
  );
}
